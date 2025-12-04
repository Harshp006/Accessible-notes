import React from "react";
import { useText } from "../context/TextContext";

export default function AccessibilityPanel() {
  const { settings, setSettings } = useText();

  const toggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const adjustLineSpacing = (e) => {
    setSettings({ ...settings, lineSpacing: parseFloat(e.target.value) });
  };

  return (
    <div className="p-4 border rounded shadow space-y-4">
      <h2 className="font-bold text-lg">Accessibility Settings</h2>
      
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={settings.dyslexicFont} onChange={() => toggle("dyslexicFont")} />
        <label>Dyslexic Font</label>
      </div>

      <div className="flex items-center gap-2">
        <label>Line Spacing</label>
        <input type="range" min="1" max="3" step="0.1" value={settings.lineSpacing} onChange={adjustLineSpacing} />
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" checked={settings.focusMode} onChange={() => toggle("focusMode")} />
        <label>Focus Mode</label>
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" checked={settings.highContrast} onChange={() => toggle("highContrast")} />
        <label>High Contrast</label>
      </div>
    </div>
  );
}
