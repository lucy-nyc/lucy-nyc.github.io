/* @ds-bundle: {"format":4,"namespace":"TestMakerDesignSystem_c0f434","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"AnswerCallout","sourcePath":"components/feedback/AnswerCallout.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"QuestionItem","sourcePath":"components/feedback/QuestionItem.jsx"},{"name":"Spinner","sourcePath":"components/feedback/Spinner.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"FieldLabel","sourcePath":"components/forms/FieldLabel.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"}],"sourceHashes":{"components/core/Button.jsx":"3cd4b0de63d7","components/core/Card.jsx":"ba8f32f1b048","components/feedback/AnswerCallout.jsx":"d4f6c6c1467d","components/feedback/Badge.jsx":"6dc48c1fb780","components/feedback/QuestionItem.jsx":"7a4cacca9987","components/feedback/Spinner.jsx":"f5ba39a0eeda","components/forms/Checkbox.jsx":"e2f7fc3ec5a5","components/forms/FieldLabel.jsx":"9c530498fdd5","components/forms/Input.jsx":"caee72da9bf7","components/forms/Select.jsx":"27486f8e9b83","components/forms/Textarea.jsx":"b23990681b4a","ui_kits/app/App.jsx":"0906d3714ab2","ui_kits/marketing/Landing.jsx":"ebbc6fa55560"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TestMakerDesignSystem_c0f434 = window.TestMakerDesignSystem_c0f434 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Test Maker button. Three variants lifted from the source:
 *  - "primary": solid rust, white text, bold (the app's "Generate test")
 *  - "ghost": outlined, muted text (the app's "Show answers" / "Import PDF")
 *  - "secondary": white fill, ink text, outlined (marketing "View on GitHub")
 * Primary/ghost read serif (app); secondary reads sans (marketing).
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  font = "serif",
  disabled = false,
  onClick,
  type = "button",
  style,
  ...rest
}) {
  const fontFamily = font === "sans" ? "var(--font-sans)" : "var(--font-serif)";
  const sizes = {
    sm: {
      padding: "0.45rem 0.9rem",
      fontSize: "0.9rem"
    },
    md: {
      padding: "0.7rem 1.6rem",
      fontSize: "1rem"
    },
    lg: {
      padding: "12px 22px",
      fontSize: "1rem"
    }
  };
  const variants = {
    primary: {
      background: "var(--accent)",
      color: "var(--text-on-accent)",
      border: "none",
      fontWeight: "var(--weight-bold)"
    },
    secondary: {
      background: "var(--surface-card-plain)",
      color: "var(--text-body)",
      border: "1px solid var(--border-marketing)",
      fontWeight: "var(--weight-semibold)"
    },
    ghost: {
      background: "none",
      color: "var(--text-muted)",
      border: "1px solid var(--border-default)",
      fontWeight: "var(--weight-normal)"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.5rem",
      borderRadius: variant === "secondary" ? "var(--radius-btn-marketing)" : "var(--radius-md)",
      fontFamily,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      transition: "opacity var(--transition-base), box-shadow var(--transition-base), transform var(--transition-fast)",
      ...sizes[size],
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Test Maker card — the warm surface that wraps every content block.
 * "warm" (default) is the app's cream card with a hairline + faint shadow.
 * "plain" is the marketing white card. "feature" is a lighter-padded plain
 * card used in the marketing feature grid.
 */
function Card({
  children,
  variant = "warm",
  style,
  ...rest
}) {
  const variants = {
    warm: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)",
      padding: "1.4rem",
      boxShadow: "var(--shadow-card)"
    },
    plain: {
      background: "var(--surface-card-plain)",
      border: "1px solid var(--border-marketing)",
      borderRadius: "var(--radius-lg)",
      padding: "18px 20px"
    },
    feature: {
      background: "var(--surface-card-plain)",
      border: "1px solid var(--border-marketing)",
      borderRadius: "var(--radius-lg)",
      padding: "18px 20px"
    },
    video: {
      background: "var(--surface-card-plain)",
      border: "1px solid var(--border-marketing)",
      borderRadius: "var(--radius-xl)",
      padding: "14px",
      boxShadow: "var(--shadow-lift)"
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/AnswerCallout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The green answer-key callout revealed under a question. Left green bar,
 * pale green fill, "Answer:" in green with an optional muted explanation. */
function AnswerCallout({
  answer,
  explanation,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      margin: "0.7rem 0 0 1.6rem",
      padding: "0.6rem 0.8rem",
      background: "var(--success-soft)",
      borderLeft: "3px solid var(--success)",
      borderRadius: "var(--radius-sm)",
      fontFamily: "var(--font-serif)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--success)"
    }
  }, "Answer:"), " ", answer), explanation ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--text-muted)",
      fontSize: "0.92rem",
      marginTop: "0.3rem"
    }
  }, explanation) : null);
}
Object.assign(__ds_scope, { AnswerCallout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/AnswerCallout.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Small pill label. Two looks from the source:
 *  - "type" (default): rust-on-soft-rust question-type tag (app)
 *  - "outline": muted uppercase pill with a hairline border (marketing "Study tool")
 */
function Badge({
  children,
  variant = "type",
  style,
  ...rest
}) {
  const base = {
    display: "inline-block",
    textTransform: "uppercase",
    letterSpacing: "var(--tracking-label)",
    fontFamily: variant === "outline" ? "var(--font-sans)" : "var(--font-serif)"
  };
  const variants = {
    type: {
      fontSize: "var(--text-2xs)",
      background: "var(--accent-soft)",
      color: "var(--text-accent)",
      padding: "0.1rem 0.5rem",
      borderRadius: "var(--radius-pill)"
    },
    outline: {
      fontSize: "13px",
      letterSpacing: "var(--tracking-badge)",
      color: "var(--text-muted)",
      border: "1px solid var(--border-marketing)",
      background: "var(--surface-card-plain)",
      borderRadius: "var(--radius-round)",
      padding: "5px 14px"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/QuestionItem.jsx
try { (() => {
const TYPE_LABEL = {
  multiple_choice: "Multiple choice",
  true_false: "True / False",
  short_answer: "Short answer"
};

/**
 * A single rendered test question — rust number, the prompt, a type Badge,
 * lettered options (A. B. C. …), and an optional revealed AnswerCallout.
 * Mirrors the app's .q block exactly.
 */
function QuestionItem({
  index = 1,
  type = "multiple_choice",
  question,
  options = [],
  answer,
  explanation,
  showAnswer = false,
  divider = true,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: divider ? "1px solid var(--border-default)" : "none",
      padding: "1.1rem 0",
      fontFamily: "var(--font-serif)",
      color: "var(--text-body)",
      lineHeight: "var(--leading-snug)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "0.6rem"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-accent)",
      fontWeight: "var(--weight-bold)",
      flexShrink: 0
    }
  }, index, "."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, question), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "type",
    style: {
      marginLeft: "0.5rem",
      verticalAlign: "middle"
    }
  }, TYPE_LABEL[type] || type))), options && options.length ? /*#__PURE__*/React.createElement("ol", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: "0.6rem 0 0 1.6rem",
      counterReset: "opt"
    }
  }, options.map((o, j) => /*#__PURE__*/React.createElement("li", {
    key: j,
    style: {
      padding: "0.25rem 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)",
      fontWeight: "var(--weight-bold)"
    }
  }, String.fromCharCode(65 + j), ".", "  "), o))) : null, showAnswer ? /*#__PURE__*/React.createElement(__ds_scope.AnswerCallout, {
    answer: answer,
    explanation: explanation
  }) : null);
}
Object.assign(__ds_scope, { QuestionItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/QuestionItem.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Spinner.jsx
try { (() => {
/** Spinning loading indicator, used inside buttons while generating / reading.
 * On the rust primary button use color="light"; on ghost use color="muted". */
function Spinner({
  color = "light",
  size = "1rem",
  style
}) {
  const borderColor = color === "muted" ? "var(--text-muted)" : "#fff";
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, `@keyframes tm-spin { to { transform: rotate(360deg); } }`), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      width: size,
      height: size,
      border: `2px solid ${borderColor}`,
      borderTopColor: "transparent",
      borderRadius: "50%",
      animation: "tm-spin 0.7s linear infinite",
      verticalAlign: "-2px",
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Spinner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Spinner.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A labelled checkbox — the app's "Question types" toggles. Normal-weight,
 * ink-colored inline label with a native checkbox (accent-tinted). */
function Checkbox({
  children,
  checked,
  defaultChecked,
  onChange,
  value,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.35rem",
      fontFamily: "var(--font-serif)",
      fontSize: "var(--text-sm)",
      color: "var(--text-body)",
      cursor: "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    value: value,
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange,
    style: {
      accentColor: "var(--accent)",
      cursor: "pointer"
    }
  }, rest)), children);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/FieldLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The uppercase, bold, wide-tracked, muted label above every field. */
function FieldLabel({
  children,
  htmlFor,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    htmlFor: htmlFor,
    style: {
      display: "block",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--weight-bold)",
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-label)",
      color: "var(--text-muted)",
      marginBottom: "0.4rem",
      fontFamily: "var(--font-serif)",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { FieldLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FieldLabel.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Single-line input (number or text). Matches the app's compact field style. */
function Input({
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("input", _extends({
    style: {
      width: "100%",
      padding: "0.55rem 0.6rem",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-md)",
      fontFamily: "var(--font-serif)",
      fontSize: "var(--text-sm)",
      background: "var(--surface-field)",
      color: "var(--text-body)",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Native select styled to match the app's compact fields (the "Difficulty" picker). */
function Select({
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("select", _extends({
    style: {
      width: "100%",
      padding: "0.55rem 0.6rem",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-md)",
      fontFamily: "var(--font-serif)",
      fontSize: "var(--text-sm)",
      background: "var(--surface-field)",
      color: "var(--text-body)",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Multiline text input — the app's "Class material" box. Warm field fill,
 * hairline border, serif, generous min-height, vertical resize. */
function Textarea({
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("textarea", _extends({
    style: {
      width: "100%",
      minHeight: "220px",
      padding: "0.9rem",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-md)",
      fontFamily: "var(--font-serif)",
      fontSize: "var(--text-md)",
      lineHeight: "var(--leading-snug)",
      resize: "vertical",
      background: "var(--surface-field)",
      color: "var(--text-body)",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/App.jsx
try { (() => {
const {
  useState
} = React;
const {
  Card,
  Button,
  Textarea,
  Input,
  Select,
  Checkbox,
  FieldLabel,
  Spinner,
  QuestionItem,
  Badge
} = window.TestMakerDesignSystem_c0f434;

// Canned sample so the kit is a real click-through without a backend.
const SAMPLE = [{
  type: "multiple_choice",
  question: "In cellular respiration, which molecule is the final electron acceptor in the electron transport chain?",
  options: ["Glucose", "Oxygen", "Carbon dioxide", "NADH"],
  answer: "Oxygen",
  explanation: "Oxygen accepts electrons at the end of the chain, forming water."
}, {
  type: "true_false",
  question: "Glycolysis takes place in the mitochondrial matrix.",
  options: ["True", "False"],
  answer: "False",
  explanation: "Glycolysis occurs in the cytoplasm, not the mitochondria."
}, {
  type: "short_answer",
  question: "Name the net number of ATP molecules produced by glycolysis per glucose molecule.",
  options: [],
  answer: "Two (2) ATP",
  explanation: "Glycolysis yields 4 ATP but consumes 2, for a net of 2."
}, {
  type: "multiple_choice",
  question: "Which process directly regenerates NAD+ during anaerobic conditions in muscle cells?",
  options: ["The Krebs cycle", "Lactic acid fermentation", "Oxidative phosphorylation", "The Calvin cycle"],
  answer: "Lactic acid fermentation",
  explanation: "Fermentation reoxidizes NADH to NAD+ so glycolysis can continue."
}];
function Header() {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      padding: "2.2rem 1.5rem 1.2rem",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: "var(--text-h1)",
      letterSpacing: "var(--tracking-display)"
    }
  }, "Test Maker"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0.4rem 0 0",
      color: "var(--text-muted)",
      fontStyle: "italic"
    }
  }, "Paste your class materials \u2014 get a mock test back."));
}
function InputCard({
  state,
  set,
  onGenerate,
  generating
}) {
  const toggleType = t => set("types", state.types.includes(t) ? state.types.filter(x => x !== t) : [...state.types, t]);
  return /*#__PURE__*/React.createElement(Card, {
    variant: "warm",
    style: {
      marginBottom: "1.5rem"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "0.4rem"
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, {
    style: {
      margin: 0
    }
  }, "Class material"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: () => set("material", state.material + (state.material ? "\n\n" : "") + SAMPLE_TEXT)
  }, "Import PDF")), /*#__PURE__*/React.createElement(Textarea, {
    value: state.material,
    onChange: e => set("material", e.target.value),
    placeholder: "Paste lecture notes, a textbook chapter, study guide, slides \u2014 anything you want to be tested on. Or import a PDF."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "1.2rem",
      marginTop: "1.1rem",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 130
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "# Questions"), /*#__PURE__*/React.createElement(Input, {
    type: "number",
    min: 1,
    max: 10,
    value: state.count,
    onChange: e => set("count", e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 130
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "Difficulty"), /*#__PURE__*/React.createElement(Select, {
    value: state.difficulty,
    onChange: e => set("difficulty", e.target.value)
  }, /*#__PURE__*/React.createElement("option", {
    value: "easy"
  }, "Easy"), /*#__PURE__*/React.createElement("option", {
    value: "medium"
  }, "Medium"), /*#__PURE__*/React.createElement("option", {
    value: "hard"
  }, "Hard"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 2,
      minWidth: 130
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "Question types"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "1rem",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    checked: state.types.includes("multiple_choice"),
    onChange: () => toggleType("multiple_choice")
  }, "Multiple choice"), /*#__PURE__*/React.createElement(Checkbox, {
    checked: state.types.includes("true_false"),
    onChange: () => toggleType("true_false")
  }, "True / False"), /*#__PURE__*/React.createElement(Checkbox, {
    checked: state.types.includes("short_answer"),
    onChange: () => toggleType("short_answer")
  }, "Short answer")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "1.2rem"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    disabled: generating,
    onClick: onGenerate
  }, generating ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Spinner, null), " Generating\u2026") : "Generate test")));
}
const SAMPLE_TEXT = "Cellular respiration is the process by which cells convert glucose and oxygen into ATP, water, and carbon dioxide. It proceeds in three stages: glycolysis in the cytoplasm, the Krebs cycle, and the electron transport chain in the mitochondria. Glycolysis nets 2 ATP; oxygen is the final electron acceptor in the electron transport chain.";
function OutputCard({
  status,
  questions,
  answersShown,
  onToggle
}) {
  if (status === "empty") {
    return /*#__PURE__*/React.createElement(Card, {
      variant: "warm"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        color: "var(--text-muted)",
        fontStyle: "italic",
        padding: "2rem 0"
      }
    }, "Your generated questions will appear here."));
  }
  if (status === "generating") {
    return /*#__PURE__*/React.createElement(Card, {
      variant: "warm"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        color: "var(--text-muted)",
        fontStyle: "italic",
        padding: "2rem 0"
      }
    }, "Writing your test \u2014 this can take a moment\u2026"));
  }
  return /*#__PURE__*/React.createElement(Card, {
    variant: "warm"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "1rem",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("strong", null, questions.length, " questions"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "0.5rem"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: onToggle
  }, answersShown ? "Hide answers" : "Show answers"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm"
  }, "Export PDF"))), questions.map((q, i) => /*#__PURE__*/React.createElement(QuestionItem, {
    key: i,
    index: i + 1,
    type: q.type,
    question: q.question,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation,
    showAnswer: answersShown,
    divider: i < questions.length - 1
  })));
}
function App() {
  const [state, setState] = useState({
    material: "",
    count: 4,
    difficulty: "medium",
    types: ["multiple_choice", "true_false", "short_answer"]
  });
  const [status, setStatus] = useState("empty"); // empty | generating | done
  const [questions, setQuestions] = useState([]);
  const [answersShown, setAnswersShown] = useState(false);
  const set = (k, v) => setState(s => ({
    ...s,
    [k]: v
  }));
  const generate = () => {
    setStatus("generating");
    setAnswersShown(false);
    setTimeout(() => {
      setQuestions(SAMPLE.slice(0, Math.max(1, Math.min(4, Number(state.count) || 4))));
      setStatus("done");
    }, 1100);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "var(--surface-page)",
      color: "var(--text-body)",
      fontFamily: "var(--font-serif)",
      lineHeight: "var(--leading-snug)"
    }
  }, /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--wrap-max)",
      margin: "0 auto",
      padding: "0 1.5rem 4rem"
    }
  }, /*#__PURE__*/React.createElement(InputCard, {
    state: state,
    set: set,
    onGenerate: generate,
    generating: status === "generating"
  }), /*#__PURE__*/React.createElement(OutputCard, {
    status: status,
    questions: questions,
    answersShown: answersShown,
    onToggle: () => setAnswersShown(v => !v)
  })));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Landing.jsx
try { (() => {
const {
  Card,
  Button,
  Badge
} = window.TestMakerDesignSystem_c0f434;
const FEATURES = [["Three question types", "Multiple choice, true/false, and short answer — pick any mix."], ["You set the shape", "Choose how many questions and the difficulty level."], ["Grounded in your material", "Every question is answerable from the text you paste — no made-up facts."], ["Import a PDF", "Pull text straight out of a PDF into the material box."], ["Answer keys", "Show or hide answers with explanations as you study."], ["Export to PDF", "Download a blank test or a full answer key to print."]];
function Landing() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "var(--surface-page-marketing)",
      color: "var(--text-body)",
      fontFamily: "var(--font-sans)",
      lineHeight: "var(--leading-body)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--wrap-max-marketing)",
      margin: "0 auto",
      padding: "0 20px"
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      padding: "72px 0 40px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, "Study tool")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-h1-hero)",
      lineHeight: "var(--leading-tight)",
      margin: "0 0 16px",
      letterSpacing: "var(--tracking-hero)"
    }
  }, "Turn your notes into a mock test"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "clamp(17px, 2.4vw, 20px)",
      color: "var(--text-muted)",
      margin: "0 auto 30px",
      maxWidth: 620
    }
  }, "Paste in class material \u2014 notes, a chapter, a study guide \u2014 and Test Maker writes you a practice exam grounded strictly in what you gave it."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      justifyContent: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    font: "sans",
    size: "lg",
    style: {
      background: "var(--accent-marketing)"
    }
  }, "Try it live \u2192"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    font: "sans",
    size: "lg"
  }, "View on GitHub"))), /*#__PURE__*/React.createElement(Card, {
    variant: "video",
    style: {
      margin: "48px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      aspectRatio: "16 / 9",
      borderRadius: 9,
      background: "linear-gradient(135deg, #efe7dc, #e3d6c6)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 62,
      height: 62,
      borderRadius: "50%",
      background: "var(--accent-marketing)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 0,
      height: 0,
      borderTop: "12px solid transparent",
      borderBottom: "12px solid transparent",
      borderLeft: "20px solid #fff",
      marginLeft: 5
    }
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "24px 0 8px"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--text-h2)",
      margin: "0 0 18px",
      letterSpacing: "-0.01em"
    }
  }, "What it does"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: 16
    }
  }, FEATURES.map(([title, body]) => /*#__PURE__*/React.createElement(Card, {
    key: title,
    variant: "feature"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 6px",
      fontSize: 16
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: "var(--text-muted)",
      fontSize: 15
    }
  }, body))))), /*#__PURE__*/React.createElement("footer", {
    style: {
      textAlign: "center",
      color: "var(--text-muted)",
      fontSize: 14,
      padding: "48px 0 64px"
    }
  }, "Built with Google Gemini \xB7", " ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--accent-marketing)"
    }
  }, "Source on GitHub"))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(Landing, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Landing.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.AnswerCallout = __ds_scope.AnswerCallout;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.QuestionItem = __ds_scope.QuestionItem;

__ds_ns.Spinner = __ds_scope.Spinner;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.FieldLabel = __ds_scope.FieldLabel;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Textarea = __ds_scope.Textarea;

})();
