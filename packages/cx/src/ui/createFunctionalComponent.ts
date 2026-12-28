import { flattenProps } from "../ui/flattenProps";
import { Create, createComponentFactory, isComponentFactory } from "../util/Component";
import { isDefined } from "../util/isDefined";
import type { ChildNode, Container } from "./Container";
import type { BooleanProp } from "./Prop";
import { PureContainerBase, PureContainerConfig } from "./PureContainer";
import type { ControllerProp } from "./Widget";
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

/** Brand type to mark CxJS functional components */
export interface CxFunctionalComponent<Props = any> {
   (props: Props & PureContainerConfig): any;
   __cxFunctionalComponent: true;
}

// Properties handled by the framework, which are not passed to functional components
interface ReservedProps {
   visible?: BooleanProp;
   if?: BooleanProp;
   controller?: ControllerProp;
   layout?: Create<typeof Container>;
   outerLayout?: Create<typeof Container>;
   putInto?: string;
   contentFor?: string;
}

// Checks if none of the values of the Declared type can be used by the framework
type IsIncompatible<Declared, Reserved> = [Declared] extends [never]
   ? false
   : [Reserved] extends [Declared]
     ? false
     : [Extract<Declared, Reserved>] extends [never]
       ? true
       : false;

// Reserved properties declared in Props with a different meaning, except in untyped props
type IncompatibleProp<Props> = string extends keyof Props
   ? never
   : {
        [K in keyof ReservedProps]-?: K extends keyof Props
           ? IsIncompatible<NonNullable<Props[K]>, NonNullable<ReservedProps[K]>> extends true
              ? K
              : never
           : never;
     }[keyof ReservedProps];

// Resolves to Factory, or to an error message if Props declare a reserved property with a different meaning.
// The first condition accepts props with open type parameters, for which the second one cannot be resolved.
type CheckReservedProps<Props, Factory> = [Props & { [key: string]: any }] extends [
   ReservedProps & { [key: string]: any },
]
   ? Factory
   : [IncompatibleProp<Props>] extends [never]
     ? Factory
     : `Property "${IncompatibleProp<Props>}" is reserved by the framework. Please use a different name.`;

// Overload 1: Preserves generic factory types (e.g. <T>(props: Props<T>) => ...)
export function createFunctionalComponent<F extends (props: any) => ChildNode | ChildNode[]>(
   factory: CheckReservedProps<Parameters<F>[0], F>,
): F & { __cxFunctionalComponent: true };

// Overload 2: Explicit Props type parameter (e.g. createFunctionalComponent<MyProps>(fn))
export function createFunctionalComponent<Props>(
   factory: CheckReservedProps<Props, (props: Props) => ChildNode | ChildNode[]>,
): CxFunctionalComponent<Props>;

export function createFunctionalComponent(factory: (props: any) => ChildNode | ChildNode[]): any {
   if (isComponentFactory(factory)) return factory as any;

   return createComponentFactory(factory, (props: any = {}) => {
      let innerProps = flattenProps(props);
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
