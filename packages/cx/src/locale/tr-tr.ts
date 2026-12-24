import { Localization } from "../ui/Localization";

const c = "tr-tr";

// Field
Localization.localize(c, "cx/widgets/Field", {
   requiredText: "Bu alan zorunludur.",
   validatingText: "Doğrulama devam ediyor...",
   validationExceptionText: "Veriler doğrulanırken bir hata oluştu. Daha fazla ayrıntı için günlüğe bakın.",
});

// LookupField
Localization.localize(c, "cx/widgets/LookupField", {
   loadingText: "Yükleniyor...",
   queryErrorText: "Veriler alınırken bir hata oluştu.",
   noResultsText: "Sonuç bulunamadı.",
   minQueryLengthMessageText: "En az {0} karakter yazın.",
   invalidOptionText: "Seçilen seçenek artık kullanılamıyor.",
});

// In common for Calendar and MonthPicker
const calendarErrorMessages = {
   maxValueErrorText: "Seçilebilecek en geç tarih: {0:d}.",
   maxExclusiveErrorText: "Şu tarihten önceki bir tarih seçin: {0:d}.",
   minValueErrorText: "Seçilebilecek en erken tarih: {0:d}.",
   minExclusiveErrorText: "Şu tarihten sonraki bir tarih seçin: {0:d}.",
};

const disabledDaysOfWeekErrorText = "Seçilen haftanın gününe izin verilmiyor.";

// Calendar
Localization.localize(c, "cx/widgets/Calendar", {
   ...calendarErrorMessages,
   disabledDaysOfWeekErrorText,
   todayButtonText: "Bugün",
   startWithMonday: true,
});

// MonthPicker
Localization.localize(c, "cx/widgets/MonthPicker", calendarErrorMessages);

// In common for DateField, DateTimeField and MonthField
const dateFieldErrorMessages = {
   ...calendarErrorMessages,
   inputErrorText: "Girilen tarih geçersiz.",
};

// MonthField
Localization.localize(c, "cx/widgets/MonthField", dateFieldErrorMessages);

// DateField
Localization.localize(c, "cx/widgets/DateField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// DateTimeField
Localization.localize(c, "cx/widgets/DateTimeField", { ...dateFieldErrorMessages, disabledDaysOfWeekErrorText });

// NumberField
Localization.localize(c, "cx/widgets/NumberField", {
   maxValueErrorText: "Girilebilecek en büyük değer: {0}.",
   maxExclusiveErrorText: "Şundan küçük bir sayı girin: {0}.",
   minValueErrorText: "Girilebilecek en küçük değer: {0}.",
   minExclusiveErrorText: "Şundan büyük bir sayı girin: {0}.",
   inputErrorText: "Girilen sayı geçersiz.",
});

// TextField
Localization.localize(c, "cx/widgets/TextField", {
   validationErrorText: "Girilen değer geçersiz.",
   minLengthValidationErrorText: "{[{0}-{1}]} karakter daha girin.",
   maxLengthValidationErrorText: "En fazla {0} karakter kullanın.",
});

// UploadButton
Localization.localize(c, "cx/widgets/UploadButton", {
   uploadInProgressText: "Yükleme devam ediyor.",
});

// MsgBox
Localization.localize(c, "cx/widgets/MsgBox", {
   okText: "Tamam",
   yesText: "Evet",
   noText: "Hayır",
});
