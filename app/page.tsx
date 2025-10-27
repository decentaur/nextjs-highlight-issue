/** Add your relevant code here for the issue to reproduce */
"use client";
import "./styles/global.css";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const textNode = document.getElementById("colorText")?.firstChild;
    if (!textNode) return;

    const range = new Range();
    range.setStart(textNode, 2);
    range.setEnd(textNode, 6);
    const ourHighlight = new Highlight(range);
    CSS.highlights.set(`highlight-test`, ourHighlight);
  }, []);

  return <h1 id="colorText">some text</h1>;
}
