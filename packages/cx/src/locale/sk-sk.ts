import { Localization } from "../ui/Localization";

const c = "sk-sk";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Toto pole je povinné.",
   validatingText: "Prebieha overovanie...",
   validationExceptionText: "Pri overovaní zadaných údajov sa vyskytla chyba. Podrobnosti nájdete v protokole.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Načítava sa...",
   queryErrorText: "Pri načítavaní údajov sa vyskytla chyba.",
   noResultsText: "Nenašli sa žiadne výsledky.",
   minQueryLengthMessageText: "Minimálny počet znakov na zadanie: {0}.",
   invalidOptionText: "Vybraná možnosť už nie je k dispozícii.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Vyberte {0:d} alebo skorší dátum.",
   maxExclusiveErrorText: "Vyberte dátum pred {0:d}.",
   minValueErrorText: "Vyberte {0:d} alebo neskorší dátum.",
   minExclusiveErrorText: "Vyberte dátum po {0:d}.",
};

const disabledDaysOfWeekErrorText = "Vybraný deň v týždni nie je povolený.";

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
   inputErrorText: "Bol zadaný neplatný dátum.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Zadajte {0} alebo menej.",
   maxExclusiveErrorText: "Zadajte číslo menšie ako {0}.",
   minValueErrorText: "Zadajte {0} alebo viac.",
   minExclusiveErrorText: "Zadajte číslo väčšie ako {0}.",
   inputErrorText: "Bolo zadané neplatné číslo.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Zadaná hodnota nie je platná.",
   minLengthValidationErrorText: "Počet chýbajúcich znakov: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Maximálny počet znakov: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Prebieha nahrávanie súboru.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Áno",
   noText: "Nie",
});
