import { Button, MsgBox } from "cx/widgets";
import "../../icons/lucide";

// @index
export default (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
    <Button
      onClick={(e) => {
        MsgBox.yesNo({
          title: "Delete Item",
          message: "This item will be permanently deleted.",
          yesText: "Delete",
          noText: "Cancel",
          yesButton: { mod: "danger", icon: "trash" },
          noButton: { mod: "hollow", icon: "x" },
          initiatingEvent: e,
        });
      }}
    >
      Confirm with Icons
    </Button>
    <Button
      onClick={(e) => {
        MsgBox.alert({
          title: "Saved",
          message: "Your changes have been saved.",
          okButton: { mod: "primary", icon: "check" },
          initiatingEvent: e,
        });
      }}
    >
      Alert with Icon
    </Button>
  </div>
);
// @index-end
