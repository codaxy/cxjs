import { Window } from "./Window";
import { Button, ButtonConfig } from "../Button";
import { Localization } from "../../ui/Localization";
import { FlexRow } from "../FlexBox";
import { registerAlertImpl } from "./alerts";
import { isString } from "../../util/isString";
import { Instance } from "../../ui/Instance";

/** Configuration of a message box button, e.g. `{ mod: "primary", icon: "check" }`. */
export type MsgBoxButtonConfig = Omit<ButtonConfig, "onClick">;

export interface MsgBoxOptions {
  message?: string;
  title?: string;
  header?: string;
  style?: string;
  /** Additional CSS class(es) applied to the message box window. */
  className?: string;
  callback?: (option?: string) => boolean | void;
  okText?: string;
  yesText?: string;
  noText?: string;
  yesButtonMod?: string;
  noButtonMod?: string;
  /** Configuration of the OK button, such as `mod`, `icon` or `className`. */
  okButton?: MsgBoxButtonConfig;
  /** Configuration of the Yes button, such as `mod`, `icon` or `className`. */
  yesButton?: MsgBoxButtonConfig;
  /** Configuration of the No button, such as `mod`, `icon` or `className`. */
  noButton?: MsgBoxButtonConfig;
  items?: any;
  children?: any;
  store?: any;
  initiatingEvent?: React.SyntheticEvent;
}

export class MsgBox {
  buttonMod?: string;
  okButton?: MsgBoxButtonConfig;
  yesButton?: MsgBoxButtonConfig;
  noButton?: MsgBoxButtonConfig;
  footerDirection?: string;
  footerJustify?:
    | "start"
    | "center"
    | "end"
    | "space-between"
    | "space-around"
    | "space-evenly"
    | false;
  okText?: string;
  yesText?: string;
  noText?: string;

  static alert(options: string | MsgBoxOptions): Promise<void> {
    let opts: MsgBoxOptions;
    if (isString(options))
      opts = {
        message: options,
      };
    else opts = options;

    return new Promise<void>(function (resolve) {
      let callback = (e: any, instance: Instance) => {
        if (opts.callback && opts.callback() === false) return;
        instance.parentOptions.dismiss();
        resolve();
      };

      let okButton = getButtonConfig(
        MsgBox.prototype.okText,
        MsgBox.prototype.okButton,
        opts.okButton,
        { text: opts.okText },
      );

      let w: Window = Window.create(
        <cx>
          <Window
            title={opts.title}
            header={opts.header}
            mod="alert"
            modal
            center
            resizable={false}
            closable={false}
            style={opts.style || "max-width: 90vw"}
            className={opts.className}
            dismissOnPopState
          >
            {opts.message || opts.items || opts.children}
            <FlexRow
              putInto="footer"
              direction={MsgBox.prototype.footerDirection}
              justify={MsgBox.prototype.footerJustify}
            >
              <Button {...okButton} onClick={callback} />
            </FlexRow>
          </Window>
        </cx>,
      ) as any;

      w.open(opts.store, { initiatingEvent: opts.initiatingEvent });
    });
  }

  static yesNo(options: string | MsgBoxOptions): Promise<string> {
    let opts: MsgBoxOptions;
    if (isString(options))
      opts = {
        message: options,
      };
    else opts = options;

    return new Promise<string>(function (resolve, reject) {
      let callback = (option: string) => (e: any, instance: Instance) => {
        if (opts.callback && opts.callback(option) === false) return;
        instance.parentOptions.dismiss();
        if (option == "yes") resolve(option);
        else resolve(option);
      };

      let yesButton = getButtonConfig(
        MsgBox.prototype.yesText,
        MsgBox.prototype.yesButton,
        opts.yesButton,
        { text: opts.yesText, mod: opts.yesButtonMod },
      );

      let noButton = getButtonConfig(
        MsgBox.prototype.noText,
        MsgBox.prototype.noButton,
        opts.noButton,
        { text: opts.noText, mod: opts.noButtonMod },
      );

      let w: Window = Window.create(
        <cx>
          <Window
            title={opts.title}
            header={opts.header}
            mod="alert"
            modal
            center
            resizable={false}
            closable={false}
            style={opts.style || "max-width: 90vw"}
            className={opts.className}
            dismissOnPopState
          >
            {opts.message || opts.items || opts.children}
            <FlexRow
              putInto="footer"
              direction={MsgBox.prototype.footerDirection}
              justify={MsgBox.prototype.footerJustify}
              hspacing="small"
            >
              <Button {...yesButton} onClick={callback("yes")} />
              <Button {...noButton} onClick={callback("no")} />
            </FlexRow>
          </Window>
        </cx>,
      ) as any;

      w.open(opts.store, { initiatingEvent: opts.initiatingEvent });
    });
  }
}

MsgBox.prototype.buttonMod = undefined;
MsgBox.prototype.footerDirection = "row";
MsgBox.prototype.footerJustify = "center";
MsgBox.prototype.okText = "OK";
MsgBox.prototype.yesText = "Yes";
MsgBox.prototype.noText = "No";
Localization.registerPrototype("cx/widgets/MsgBox", MsgBox);

// Each source overrides the previous ones: the default text and `buttonMod`,
// the button config set on the prototype, the button config passed in the
// options, and the shorthands of the options, e.g. `yesText`, `yesButtonMod`.
function getButtonConfig(
  defaultText: string | undefined,
  prototypeConfig: MsgBoxButtonConfig | undefined,
  config: MsgBoxButtonConfig | undefined,
  shorthands: { text?: string; mod?: string },
): MsgBoxButtonConfig {
  let result: MsgBoxButtonConfig = {
    text: defaultText,
    mod: MsgBox.prototype.buttonMod,
    ...prototypeConfig,
    ...config,
  };
  if (shorthands.text) result.text = shorthands.text;
  if (shorthands.mod) result.mod = shorthands.mod;
  return result;
}

export function enableMsgBoxAlerts(): void {
  registerAlertImpl({
    yesNo: MsgBox.yesNo.bind(MsgBox),
    alert: MsgBox.alert.bind(MsgBox),
  });
}
