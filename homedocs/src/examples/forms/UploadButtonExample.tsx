import { createModel } from "cx/data";
import { Controller } from "cx/ui";
import { UploadButton } from "cx/widgets";
import "../../icons/lucide";

// @model
interface Model {
  status: string;
}

const m = createModel<Model>();
// @model-end

// @controller
class PageController extends Controller {
  private uploadTimer?: ReturnType<typeof setInterval>;

  onUploadStarting(_xhr: XMLHttpRequest, _instance: unknown, file: File) {
    clearInterval(this.uploadTimer);
    if (!file.type.startsWith("image/")) {
      this.store.set(m.status, "Only images are allowed.");
      return false;
    }
    if (file.size > 1e6) {
      this.store.set(m.status, "File is too large (max 1 MB).");
      return false;
    }

    let progress = 0;
    this.store.set(m.status, `Simulating upload of ${file.name}…`);
    this.uploadTimer = setInterval(() => {
      progress += 20;
      if (progress < 100) {
        this.store.set(m.status, `Simulated upload: ${progress}%`);
      } else {
        clearInterval(this.uploadTimer);
        this.store.set(m.status, "Upload complete (status: 200, simulated)");
      }
    }, 200);

    // Return false so UploadButton never sends the file in this demo.
    return false;
  }

  onDestroy() {
    clearInterval(this.uploadTimer);
  }
}
// @controller-end

// @index
export default (
  <div class="flex flex-col gap-4" controller={PageController}>
    <p class="text-sm text-gray-600">Local simulation. No files are sent.</p>
    <div class="flex flex-wrap gap-2">
      <UploadButton
        icon="upload"
        url="#"
        accept="image/*"
        onUploadStarting="onUploadStarting"
      >
        Upload Image
      </UploadButton>
      <UploadButton icon="upload" disabled>
        Disabled
      </UploadButton>
    </div>
    <div class="text-sm text-gray-600" role="status" text={m.status} />
  </div>
);
// @index-end
