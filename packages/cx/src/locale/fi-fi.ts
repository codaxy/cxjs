import { Localization } from "../ui/Localization";

const c = "fi-fi";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Tämä kenttä on pakollinen.",
   validatingText: "Tarkistus on käynnissä...",
   validationExceptionText: "Tietojen tarkistuksessa tapahtui virhe. Katso lisätietoja lokista.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Ladataan...",
   queryErrorText: "Tietojen haussa tapahtui virhe.",
   noResultsText: "Tuloksia ei löytynyt.",
   minQueryLengthMessageText: "Kirjoitettavien merkkien vähimmäismäärä: {0}.",
   invalidOptionText: "Valittu vaihtoehto ei ole enää saatavilla.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Valitse {0:d} tai aikaisempi päivämäärä.",
   maxExclusiveErrorText: "Valitse päivämäärä ennen {0:d}.",
   minValueErrorText: "Valitse {0:d} tai myöhempi päivämäärä.",
   minExclusiveErrorText: "Valitse päivämäärä {0:d} jälkeen.",
};

const disabledDaysOfWeekErrorText = "Valittu viikonpäivä ei ole sallittu.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Tänään",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Päivämäärä on virheellinen.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Anna {0} tai pienempi luku.",
   maxExclusiveErrorText: "Anna luku, joka on pienempi kuin {0}.",
   minValueErrorText: "Anna {0} tai suurempi luku.",
   minExclusiveErrorText: "Anna luku, joka on suurempi kuin {0}.",
   inputErrorText: "Luku on virheellinen.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Annettu arvo on virheellinen.",
   minLengthValidationErrorText: "Puuttuvien merkkien määrä: {[{0}-{1}]}.",
   maxLengthValidationErrorText: "Merkkien enimmäismäärä: {0}.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Lataus on käynnissä.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "OK",
   yesText: "Kyllä",
   noText: "Ei",
});
