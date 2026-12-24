import { Localization } from "../ui/Localization";

const c = "sl-si";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "To polje je obvezno.",
   validatingText: "Preverjanje poteka...",
   validationExceptionText: "Pri preverjanju podatkov je prišlo do napake. Za več podrobnosti preverite dnevnik.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Nalaganje...",
   queryErrorText: "Pri pridobivanju podatkov je prišlo do napake.",
   noResultsText: "Ni najdenih rezultatov.",
   minQueryLengthMessageText: "Najmanjše število znakov za vnos: {0}.",
   invalidOptionText: "Izbrana možnost ni več na voljo.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Izberite {0:d} ali zgodnejši datum.",
   maxExclusiveErrorText: "Izberite datum pred {0:d}.",
   minValueErrorText: "Izberite {0:d} ali poznejši datum.",
   minExclusiveErrorText: "Izberite datum po {0:d}.",
};

const disabledDaysOfWeekErrorText = "Izbrani dan v tednu ni dovoljen.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Danes",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Vneseni datum ni veljaven.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Vnesite {0} ali manj.",
   maxExclusiveErrorText: "Vnesite število, manjše od {0}.",
   minValueErrorText: "Vnesite {0} ali več.",
   minExclusiveErrorText: "Vnesite število, večje od {0}.",
   inputErrorText: "Vneseno število ni veljavno.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Vnesena vrednost ni veljavna.",
   minLengthValidationErrorText: "Število manjkajočih znakov: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Največje število znakov: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Nalaganje datoteke poteka.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "V redu",
   yesText: "Da",
   noText: "Ne",
});
