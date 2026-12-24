import { flattenProps } from "../ui/flattenProps";
import { isAccessorChain } from "../data/createAccessorModelProxy";
import { createComponentFactory, isComponentFactory } from "../util/Component";
import { Console } from "../util/Console";
import { isDefined } from "../util/isDefined";
import { isFunction } from "../util/isFunction";
import { isString } from "../util/isString";
import { ChildNode } from "./Container";
import { PureContainerBase, PureContainerConfig } from "./PureContainer";
import { UseParentLayout } from "./layout/UseParentLayout";

let currentInstance: any = null;

export interface FunctionalComponentConfig extends PureContainerConfig {
   /** Factory function that creates children based on props. */
   childrenFactory?: (props: any) => ChildNode | ChildNode[];

   /** Props passed to the children factory. */
   props?: any;
}

class FunctionalComponent extends PureContainerBase<FunctionalComponentConfig> {
   declare childrenFactory: (props: any) => any;
   declare props: any;

   constructor(config?: FunctionalComponentConfig) {
      super(config);
   }

   initInstance(context: any, instance: any) {
      instance.store = instance.parentStore;
      this.clear();
      currentInstance = instance;
      this.add(this.childrenFactory(this.props));
      instance.content = this.layout ? this.layout.items : this.items;
      this.clear();
      currentInstance = null;
   }

   explore(context: any, instance: any) {
      if (this.layout) this.layout.items = instance.content;
      else this.items = instance.content;
      this.exploreItems(context, instance, instance.content);
      if (instance.computables) {
         instance.computables.forEach((cb: any) => cb(instance.store.getData()));
      }
   }
}

function isLayout(layout: any): boolean {
   if (isAccessorChain(layout)) return false;
   if (isFunction(layout)) return !!(layout as any).isComponentType || isComponentFactory(layout);
   if (isString(layout)) {
      // layouts can be given by alias
      try {
         PureContainerBase.create(layout);
         return true;
      } catch {
         return false;
      }
   }
   return !!(layout.isComponent || layout.type || layout.$type);
}

/** Brand type to mark CxJS functional components */
export interface CxFunctionalComponent<Props = any> {
   (props: Props & PureContainerConfig): any;
   __cxFunctionalComponent: true;
}

// Overload 1: Preserves generic factory types (e.g. <T>(props: Props<T>) => ...)
export function createFunctionalComponent<F extends (props: any) => ChildNode | ChildNode[]>(
   factory: F,
): F & { __cxFunctionalComponent: true };

// Overload 2: Explicit Props type parameter (e.g. createFunctionalComponent<MyProps>(fn))
export function createFunctionalComponent<Props>(
   factory: (props: Props) => ChildNode | ChildNode[],
): CxFunctionalComponent<Props>;

export function createFunctionalComponent(factory: (props: any) => ChildNode | ChildNode[]): any {
   if (isComponentFactory(factory)) return factory as any;

   return createComponentFactory(factory, (props: any = {}) => {
      let innerProps = flattenProps(props);

      if (process.env.NODE_ENV !== "production" && innerProps.layout && !isLayout(innerProps.layout))
         Console.warn(
            `The "layout" property of ${factory.name || "a functional component"} is not a valid layout. ` +
               "This property is reserved for inner layouts and it is not passed to the component. Please use a different name.",
         );

      delete innerProps.visible;
      delete innerProps.if;
      delete innerProps.controller;
      delete innerProps.layout;
      delete innerProps.outerLayout;
      delete innerProps.putInto;
      delete innerProps.contentFor;
      delete innerProps.jsxAttributes;
      delete innerProps.$type;
      delete innerProps.vdomKey;

      return {
         type: FunctionalComponent,
         visible: isDefined(props.if) ? props.if : isDefined(props.visible) ? props.visible : true,
         layout: props.layout || UseParentLayout,
         controller: props.controller,
         outerLayout: props.outerLayout,
         putInto: props.contentFor || props.putInto,
         vdomKey: props.vdomKey,
         childrenFactory: factory,
         props: innerProps,
      };
   });
}

export function getCurrentInstance() {
   return currentInstance;
}
