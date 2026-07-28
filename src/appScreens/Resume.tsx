import { useEffect, useRef, useState } from "react";
import { Download, FileWarning } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import AppScreen from "./AppScreen";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
const RESUME_PATH = "/files/resume.pdf";

export default function Resume() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(320);
  const [pages, setPages] = useState(0);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.min(entry.contentRect.width - 24, 820)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <AppScreen>
      <AppScreen.Root>
        <AppScreen.Header title="Resume" trailingAction={<a className="header-icon-button" href={RESUME_PATH} download aria-label="Download resume"><Download /></a>} />
        <AppScreen.Content className="resume-content" ref={containerRef}>
          <Document file={RESUME_PATH} onLoadSuccess={({ numPages }) => setPages(numPages)} loading={<div className="resume-state">Loading resume…</div>} error={<div className="resume-state"><FileWarning /><h2>Resume unavailable</h2><p>The PDF could not be loaded. You can still try downloading it.</p></div>}>
            {Array.from({ length: pages }, (_, index) => <Page key={index + 1} pageNumber={index + 1} width={width} renderTextLayer renderAnnotationLayer />)}
          </Document>
        </AppScreen.Content>
      </AppScreen.Root>
    </AppScreen>
  );
}
