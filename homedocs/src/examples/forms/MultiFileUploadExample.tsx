import { append, createModel } from "cx/data";
import {
  computable,
  Controller,
  expr,
  isNonEmpty,
  LabelsTopLayout,
} from "cx/ui";
import {
  Button,
  Grid,
  LabeledContainer,
  ProgressBar,
  Repeater,
  UploadButton,
  ValidationGroup,
  Validator,
  type ValidationErrorData,
} from "cx/widgets";
import "../../icons/lucide";

// @model
interface FileEntry {
  file: File;
  invalid?: {
    size?: boolean;
    type?: boolean;
  };
}

interface Model {
  form: {
    files: FileEntry[];
    invalid: boolean;
    visited: boolean;
    progress: number;
    uploadInProgress: boolean;
    status: string;
    errors: ValidationErrorData[];
  };
  $record: FileEntry;
  $error: ValidationErrorData;
}

const m = createModel<Model>();
// @model-end

function formatFileSize(size: number): string {
  if (size >= 1e6) return `${(size / 1e6).toFixed(1)} MB`;
  return `${Math.round(size / 1e3)} KB`;
}

// @controller
class PageController extends Controller {
  private uploadTimer?: ReturnType<typeof setInterval>;

  onUploadStarting(_xhr: XMLHttpRequest, instance: any, file: File) {
    const invalidSize = file.size > 1e6;
    const invalidType = !file.type.startsWith("image/");

    const entry: FileEntry = { file };
    if (invalidSize || invalidType) {
      entry.invalid = { size: invalidSize, type: invalidType };
    }

    instance.store.update(m.form.files, append, entry);
    this.store.set(m.form.visited, false);
    this.store.delete(m.form.progress);
    this.store.delete(m.form.status);
    return false;
  }

  upload() {
    if (this.store.get(m.form.uploadInProgress)) return;
    if (this.store.get(m.form.invalid)) {
      this.store.set(m.form.visited, true);
      return;
    }

    let step = 0;
    this.store.set(m.form.progress, 0);
    this.store.set(m.form.uploadInProgress, true);
    this.store.set(m.form.status, "Simulating upload…");
    this.uploadTimer = setInterval(() => {
      this.store.set(m.form.progress, ++step / 5);
      if (step === 5) {
        clearInterval(this.uploadTimer);
        this.store.delete(m.form.files);
        this.store.set(
          m.form.status,
          "Upload complete (status: 200, simulated)",
        );
        this.store.set(m.form.uploadInProgress, false);
      }
    }, 200);
  }

  onDestroy() {
    clearInterval(this.uploadTimer);
  }

  onRemoveFile(e: any, { store }: any) {
    store.delete(m.$record);
    this.store.set(m.form.visited, false);
  }

  onClearForm() {
    this.store.delete(m.form);
  }
}
// @controller-end

// @index
export default (
  <div controller={PageController}>
    <p class="mb-3 text-sm text-gray-600">
      Local simulation. No files are sent.
    </p>
    <ValidationGroup invalid={m.form.invalid} errors={m.form.errors}>
      <Validator
        value={m.form.files}
        onValidate={(files: FileEntry[] = []) =>
          files.length < 1 && "Please select at least one file."
        }
      />
      <Validator
        value={m.form.files}
        onValidate={(files: FileEntry[]) =>
          files?.some((f) => f.invalid) &&
          "Only images with size up to 1 MB are allowed."
        }
      />

      <UploadButton
        text="Choose files"
        url="#"
        multiple
        onUploadStarting="onUploadStarting"
        icon="search"
        disabled={m.form.uploadInProgress}
      />

      <LabelsTopLayout vertical mod="stretch">
        <LabeledContainer label="Files to upload:">
          <Grid
            records={m.form.files}
            recordAlias={m.$record}
            emptyText="Select image files (max 1 MB each)."
            columns={[
              {
                header: "File name",
                field: "file.name",
                class: expr(m.$record.invalid.type, (invalid) =>
                  invalid ? "text-red-600 italic" : "",
                ),
              },
              {
                header: "Size",
                value: computable(m.$record.file.size, (s) =>
                  formatFileSize(s ?? 0),
                ),
                align: "right",
                defaultWidth: 80,
                class: expr(m.$record.invalid.size, (invalid) =>
                  invalid ? "text-red-600 italic" : "",
                ),
              },
              {
                align: "center",
                defaultWidth: 50,
                items: (
                  <Button
                    icon="x"
                    mod="hollow"
                    onClick="onRemoveFile"
                    disabled={m.form.uploadInProgress}
                  />
                ),
              },
            ]}
          />
        </LabeledContainer>
        <LabeledContainer label="Progress:" visible={m.form.uploadInProgress}>
          <ProgressBar value={m.form.progress} />
        </LabeledContainer>
      </LabelsTopLayout>

      <div visible={isNonEmpty(m.form.errors)} class="mt-4">
        <Repeater
          records={m.form.errors}
          recordAlias={m.$error}
          visible={expr(
            m.form.invalid,
            m.form.visited,
            (invalid, visited) => invalid && visited,
          )}
        >
          <div class="text-red-600 italic" text={m.$error.message} />
        </Repeater>
      </div>

      <div class="flex justify-between mt-4">
        <Button
          text="Clear"
          onClick="onClearForm"
          icon="trash"
          disabled={m.form.uploadInProgress}
        />
        <Button
          text="Upload"
          onClick="upload"
          icon="upload"
          disabled={m.form.uploadInProgress}
        />
      </div>
    </ValidationGroup>
    <div
      class="mt-3 text-sm text-gray-600"
      role="status"
      text={m.form.status}
    />
  </div>
);
// @index-end
