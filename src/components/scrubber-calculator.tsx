"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Calculator, RotateCcw } from "lucide-react";
import { whatsappHref } from "@/lib/site";

const numberValue = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
};

const format = (value: number, digits = 2) =>
  new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  }).format(value);

export function ScrubberCalculator() {
  const [quantity, setQuantity] = useState("1000");
  const [materialPerPiece, setMaterialPerPiece] = useState("10");
  const [wastage, setWastage] = useState("5");
  const [pricePerKg, setPricePerKg] = useState("");
  const [packagingPerPiece, setPackagingPerPiece] = useState("");

  const result = useMemo(() => {
    const pieces = numberValue(quantity);
    const grams = numberValue(materialPerPiece);
    const wastagePercent = numberValue(wastage);
    const rate = numberValue(pricePerKg);
    const packaging = numberValue(packagingPerPiece);
    const baseKg = (pieces * grams) / 1000;
    const requiredKg = baseKg * (1 + wastagePercent / 100);
    const materialCost = requiredKg * rate;
    const packagingCost = pieces * packaging;
    return {
      baseKg,
      requiredKg,
      materialCost,
      packagingCost,
      totalCost: materialCost + packagingCost,
      costPerPiece: pieces > 0 ? (materialCost + packagingCost) / pieces : 0,
    };
  }, [quantity, materialPerPiece, wastage, pricePerKg, packagingPerPiece]);

  const message = [
    "Hello TINKAAZ, please help me with a scrubber material enquiry.",
    `Order quantity: ${format(numberValue(quantity), 0)} pieces`,
    `Material per piece: ${format(numberValue(materialPerPiece))} g`,
    `Wastage allowance: ${format(numberValue(wastage))}%`,
    `Estimated material required: ${format(result.requiredKg)} kg`,
    pricePerKg ? `Material rate: ₹${format(numberValue(pricePerKg))}/kg` : "",
    packagingPerPiece ? `Packaging per piece: ₹${format(numberValue(packagingPerPiece))}` : "",
    pricePerKg ? `Estimated material + packaging cost: ₹${format(result.totalCost)}` : "",
    "Please confirm actual specifications, availability and quotation.",
  ].filter(Boolean).join("\n");

  function reset() {
    setQuantity("1000");
    setMaterialPerPiece("10");
    setWastage("5");
    setPricePerKg("");
    setPackagingPerPiece("");
  }

  return (
    <div className="scrubber-calculator">
      <div className="calculator-input-panel">
        <div className="calculator-panel-heading">
          <span className="calculator-icon"><Calculator size={19} /></span>
          <div><span className="eyebrow">Your order details</span><h2>Set your requirements</h2></div>
        </div>
        <div className="calculator-fields">
          <label className="calculator-field">
            <span>Order quantity <small>pieces</small></span>
            <input type="number" min="0" step="1" inputMode="numeric" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
          </label>
          <label className="calculator-field">
            <span>Material per scrubber <small>grams / piece</small></span>
            <input type="number" min="0" step="0.01" inputMode="decimal" value={materialPerPiece} onChange={(event) => setMaterialPerPiece(event.target.value)} />
            <small className="field-hint">Enter the actual material weight for your selected scrubber.</small>
          </label>
          <label className="calculator-field">
            <span>Wastage allowance <small>%</small></span>
            <input type="number" min="0" max="100" step="0.1" inputMode="decimal" value={wastage} onChange={(event) => setWastage(event.target.value)} />
          </label>
          <label className="calculator-field">
            <span>Material rate <small>₹ / kg · optional</small></span>
            <input type="number" min="0" step="0.01" inputMode="decimal" placeholder="Enter your rate" value={pricePerKg} onChange={(event) => setPricePerKg(event.target.value)} />
          </label>
          <label className="calculator-field calculator-field-wide">
            <span>Packaging cost <small>₹ / piece · optional</small></span>
            <input type="number" min="0" step="0.01" inputMode="decimal" placeholder="Enter packaging cost per piece" value={packagingPerPiece} onChange={(event) => setPackagingPerPiece(event.target.value)} />
          </label>
        </div>
        <button className="calculator-reset" type="button" onClick={reset}><RotateCcw size={14} /> Reset values</button>
      </div>

      <aside className="calculator-result-panel" aria-live="polite">
        <span className="eyebrow eyebrow-light">Estimated requirement</span>
        <p className="result-label">Material to plan for</p>
        <div className="result-number">{format(result.requiredKg)} <span>kg</span></div>
        <div className="result-breakdown">
          <div><span>Net material (before wastage)</span><strong>{format(result.baseKg)} kg</strong></div>
          <div><span>Wastage allowance</span><strong>{format(result.requiredKg - result.baseKg)} kg</strong></div>
          {pricePerKg !== "" && <div><span>Material cost</span><strong>₹{format(result.materialCost)}</strong></div>}
          {packagingPerPiece !== "" && <div><span>Packaging cost</span><strong>₹{format(result.packagingCost)}</strong></div>}
          {pricePerKg !== "" && <div className="result-total"><span>Estimated total</span><strong>₹{format(result.totalCost)}</strong></div>}
          {pricePerKg !== "" && <div><span>Estimated cost per piece</span><strong>₹{format(result.costPerPiece)}</strong></div>}
        </div>
        <p className="calculator-disclaimer">Planning estimate only. Actual consumption depends on scrubber construction, material grade, process loss and final specifications. Rates and taxes are not verified by this calculator.</p>
        <a className="button button-light calculator-cta" href={whatsappHref(message)} target="_blank" rel="noreferrer">
          Discuss this requirement <ArrowUpRight size={16} />
        </a>
      </aside>
    </div>
  );
}
