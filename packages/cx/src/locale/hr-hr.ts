import { Localization } from "../ui/Localization";

const c = "hr-hr";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Ovo polje je obavezno.",
   validatingText: "Provjera je u tijeku...",
   validationExceptionText: "Došlo je do pogreške prilikom provjere podataka. Više pojedinosti potražite u zapisniku.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Učitavanje...",
   queryErrorText: "Došlo je do pogreške prilikom dohvaćanja podataka.",
   noResultsText: "Nema pronađenih rezultata.",
   minQueryLengthMessageText: "Najmanji broj znakova za unos: {0}.",
   invalidOptionText: "Odabrana opcija više nije dostupna.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Odaberite {0:d} ili raniji datum.",
   maxExclusiveErrorText: "Odaberite datum prije {0:d}.",
   minValueErrorText: "Odaberite {0:d} ili kasniji datum.",
   minExclusiveErrorText: "Odaberite datum nakon {0:d}.",
};

const disabledDaysOfWeekErrorText = "Odabrani dan u tjednu nije dopušten.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Danas",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Unesen je neispravan datum.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Unesite {0} ili manje.",
   maxExclusiveErrorText: "Unesite broj manji od {0}.",
   minValueErrorText: "Unesite {0} ili više.",
   minExclusiveErrorText: "Unesite broj veći od {0}.",
   inputErrorText: "Unesen je neispravan broj.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Unesena vrijednost nije ispravna.",
   minLengthValidationErrorText: "Broj znakova koji nedostaju: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Najveći broj znakova: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Prijenos datoteke je u tijeku.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "U redu",
   yesText: "Da",
   noText: "Ne",
});
