import { Localization } from "../ui/Localization";

const c = "cs-cz";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Toto pole je povinné.",
   validatingText: "Probíhá ověřování...",
   validationExceptionText: "Při ověřování zadaných údajů došlo k chybě. Podrobnosti najdete v protokolu.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Načítání...",
   queryErrorText: "Při načítání dat došlo k chybě.",
   noResultsText: "Nebyly nalezeny žádné výsledky.",
   minQueryLengthMessageText: "Minimální počet znaků k zadání: {0}.",
   invalidOptionText: "Vybraná možnost již není k dispozici.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Vyberte {0:d} nebo dřívější datum.",
   maxExclusiveErrorText: "Vyberte datum před {0:d}.",
   minValueErrorText: "Vyberte {0:d} nebo pozdější datum.",
   minExclusiveErrorText: "Vyberte datum po {0:d}.",
};

const disabledDaysOfWeekErrorText = "Vybraný den v týdnu není povolen.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Dnes",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Bylo zadáno neplatné datum.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Zadejte {0} nebo méně.",
   maxExclusiveErrorText: "Zadejte číslo menší než {0}.",
   minValueErrorText: "Zadejte {0} nebo více.",
   minExclusiveErrorText: "Zadejte číslo větší než {0}.",
   inputErrorText: "Bylo zadáno neplatné číslo.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Zadaná hodnota není platná.",
   minLengthValidationErrorText: "Počet chybějících znaků: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Maximální počet znaků: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Probíhá nahrávání souboru.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Ano",
   noText: "Ne",
});
