import { Localization } from "../ui/Localization";

const c = "hu-hu";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "A mező kitöltése kötelező.",
   validatingText: "Ellenőrzés folyamatban...",
   validationExceptionText: "Hiba történt az adatok ellenőrzése közben. A részleteket a naplóban találja.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Betöltés...",
   queryErrorText: "Hiba történt az adatok lekérdezése közben.",
   noResultsText: "Nincs találat.",
   minQueryLengthMessageText: "Írjon be legalább {0} karaktert.",
   invalidOptionText: "A kiválasztott lehetőség már nem érhető el.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "A legkésőbbi választható dátum: {0:d}.",
   maxExclusiveErrorText: "Válasszon a következőnél korábbi dátumot: {0:d}.",
   minValueErrorText: "A legkorábbi választható dátum: {0:d}.",
   minExclusiveErrorText: "Válasszon a következőnél későbbi dátumot: {0:d}.",
};

const disabledDaysOfWeekErrorText = "A hét kiválasztott napja nem engedélyezett.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Ma",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "A megadott dátum érvénytelen.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "A megadható legnagyobb érték: {0}.",
   maxExclusiveErrorText: "Adjon meg a következőnél kisebb számot: {0}.",
   minValueErrorText: "A megadható legkisebb érték: {0}.",
   minExclusiveErrorText: "Adjon meg a következőnél nagyobb számot: {0}.",
   inputErrorText: "A megadott szám érvénytelen.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "A megadott érték érvénytelen.",
   minLengthValidationErrorText: "Írjon be még {[{0}-{1}]} karaktert.",
   maxLengthValidationErrorText: "Legfeljebb {0} karaktert használjon.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "A feltöltés folyamatban van.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Igen",
   noText: "Nem",
});
