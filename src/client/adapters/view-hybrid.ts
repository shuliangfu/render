/**
 * View 客户端适配器 — Hybrid（含 hydrate、createReactiveRootHydrate）。
 * `hydrate` / `mount` 均来自 @dreamer/view 主入口；createReactiveRoot* 由主 view 适配器实现并在此 re-export。
 *
 * @module @dreamer/render/client/view-hybrid
 * @packageDocumentation
 *
 * **导出：** hydrate、buildViewTree、createReactiveRoot、createReactiveRootHydrate
 *
 * 水合：与完整 view 适配器一致，默认 `mismatchMode: "continue"`，并透传
 * `bindings`／`warnMismatch`／`onMismatch`／`when`／显式严模式（view 3.0 R1／R3 省略时更严）。
 * `when` 省略或 `load` 仍立刻水合；组件树在交给 view 的函数内创建。
 */

import {
  hydrate as viewHydrate,
  type JSXElementType,
  mount,
  type VNode,
} from "@dreamer/view";
import { jsx } from "@dreamer/view/jsx-runtime";
import { createReactiveRoot, createReactiveRootHydrate } from "./view.ts";
import type {
  CSRRenderResult,
  HydrationOptions,
  LayoutComponent,
} from "../types.ts";
import { resolveViewHydrateOptions } from "../utils/view-hydrate-options.ts";
import {
  handleRenderError,
  renderErrorFallback,
} from "../utils/error-handler.ts";
import {
  composeLayouts,
  createComponentTree,
  shouldSkipLayouts,
} from "../utils/layout.ts";
import {
  createPerformanceMonitor,
  recordPerformanceMetrics,
} from "../utils/performance.ts";

/** mount / hydrate 返回的根 dispose */
type ViewRootDispose = () => void;

/** View createElement 等价：用 jsx(type, props, key) 构建 VNode。createComponentTree 传入 (component, props)；children 来自 props.children。 */
function viewCreateElement(
  component: unknown,
  props: unknown,
  ...children: unknown[]
): VNode {
  const rest = (props as Record<string, unknown>) ?? {};
  const fromArgs = children.length === 1
    ? children[0]
    : children.length > 1
    ? children
    : undefined;
  const resolvedChildren = fromArgs !== undefined ? fromArgs : rest.children;
  return jsx(
    component as JSXElementType,
    { ...rest, children: resolvedChildren },
    undefined,
  );
}

function debugLog(
  debug: boolean | undefined,
  prefix: string,
  ...args: unknown[]
): void {
  if (debug) {
    console.log(`[@dreamer/render:${prefix}]`, ...args);
  }
}

/**
 * 根据页面组件、props 与可选 layouts 构建 View 根 VNode。
 * 供 createReactiveRoot / createReactiveRootHydrate 的 buildTree 使用。
 *
 * @param component - 页面组件（函数或对象）
 * @param props - 组件 props
 * @param layouts - 可选布局（外到内）
 * @param skipLayouts - 是否跳过布局
 * @returns 供 hydrate / mount 使用的根 VNode
 */
export function buildViewTree(
  component: unknown,
  props: Record<string, unknown>,
  layouts?: LayoutComponent[],
  skipLayouts?: boolean,
): VNode {
  const shouldSkip = skipLayouts || shouldSkipLayouts(component);
  const componentConfig = layouts && layouts.length > 0 && !shouldSkip
    ? composeLayouts("view", component, props, layouts, shouldSkip)
    : { component, props };
  return createComponentTree(
    viewCreateElement,
    componentConfig as { component: unknown; props: Record<string, unknown> },
  ) as VNode;
}

export { createReactiveRoot, createReactiveRootHydrate };

/**
 * 用 View 引擎对服务端渲染的 HTML 做水合。
 *
 * @param options - 水合选项：component、props、container、layouts、skipLayouts、errorHandler、performance、debug、mismatchMode、bindings、warnMismatch、onMismatch、when
 * @returns 含 unmount、update、instance、performance 的结果；出错时返回含 unmount、instance 的对象
 * @throws 组件非法或容器未找到时抛出
 */
export function hydrate(options: HydrationOptions): CSRRenderResult {
  const {
    component,
    props = {},
    layouts,
    skipLayouts,
    container,
    errorHandler,
    performance: perfOptions,
    debug,
  } = options;
  const viewHydrateOpts = resolveViewHydrateOptions(options);

  debugLog(debug, "hydrate", "view", {
    container: typeof container === "string" ? container : "HTMLElement",
    layoutsCount: layouts?.length ?? 0,
    skipLayouts,
    componentType: component == null ? "null" : typeof component,
  });

  if (
    component == null ||
    (typeof component !== "function" && typeof component !== "object")
  ) {
    throw new Error(
      `Invalid hydration component: expected function or object, got ${
        component === undefined ? "undefined" : typeof component
      }`,
    );
  }

  const perfMonitor = createPerformanceMonitor(perfOptions);
  if (perfMonitor) {
    perfMonitor.start("view", "hydrate");
  }

  const containerElement = typeof container === "string"
    ? document.querySelector(container) as HTMLElement
    : container;

  if (!containerElement) {
    throw new Error(`Container element not found: ${container}`);
  }

  try {
    const shouldSkip = skipLayouts || shouldSkipLayouts(component);
    const componentConfig = layouts && layouts.length > 0 && !shouldSkip
      ? composeLayouts("view", component, props, layouts, shouldSkip)
      : { component, props };

    /**
     * 默认 continue＋可透传 bindings／严模式／when（见 view.ts hydrate 与 resolveViewHydrateOptions）。
     * hybrid 契约同「未传严模式时激活后保留 SSR 内容」。
     * 组件树在 fn 内创建，推迟的 when 才会连组件调用一起推迟。
     */
    let currentDispose = viewHydrate(
      () =>
        createComponentTree(
          viewCreateElement,
          componentConfig as {
            component: unknown;
            props: Record<string, unknown>;
          },
        ) as VNode,
      containerElement,
      viewHydrateOpts,
    ) as ViewRootDispose;

    debugLog(debug, "hydrate", "view hydrate complete");

    let performanceMetrics;
    if (perfMonitor) {
      performanceMetrics = perfMonitor.end();
      recordPerformanceMetrics(performanceMetrics, perfOptions);
    }

    return {
      unmount: () => {
        currentDispose();
      },
      update: (newProps: Record<string, unknown>) => {
        currentDispose();
        const newVNode = createComponentTree(
          viewCreateElement,
          { component, props: newProps },
        ) as VNode;
        currentDispose = mount(
          () => newVNode,
          containerElement,
        ) as ViewRootDispose;
      },
      instance: containerElement,
      performance: performanceMetrics,
    };
  } catch (error) {
    handleRenderError(
      error,
      { engine: "view", component, phase: "hydrate" },
      errorHandler,
    ).then((shouldUseFallback) => {
      if (shouldUseFallback && errorHandler?.fallbackComponent) {
        try {
          containerElement.textContent = "";
          const fallbackVNode = createComponentTree(
            viewCreateElement,
            {
              component: errorHandler.fallbackComponent,
              props: { error },
            },
          ) as VNode;
          mount(() => fallbackVNode, containerElement);
        } catch {
          renderErrorFallback(
            containerElement,
            error instanceof Error ? error : new Error(String(error)),
            "hydrate",
          );
        }
      } else {
        renderErrorFallback(
          containerElement,
          error instanceof Error ? error : new Error(String(error)),
          "hydrate",
        );
      }
    });

    return {
      unmount: () => {},
      instance: containerElement,
    };
  }
}
