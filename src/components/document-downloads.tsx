import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

const RESUME_PDF_URL = "/Zachary%20Yaninek%20Resume.pdf";
export const CV_PDF_URL = "/Zachary%20Yaninek%20CV.pdf";

export function DocumentDownloads() {
  return (
    <div id="downloads" className="no-print flex scroll-mt-24 flex-wrap gap-3">
      <Button asChild variant="default">
        <a href={RESUME_PDF_URL} download>
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Resume
        </a>
      </Button>
      <Button asChild variant="outline">
        <a href={CV_PDF_URL} download>
          <Download className="h-4 w-4" aria-hidden="true" />
          Download CV
        </a>
      </Button>
    </div>
  );
}
