"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Input = void 0;
const react_1 = __importDefault(require("react"));
const Input = ({ type = 'text', placeholder, value, onChange, label, error, disabled = false, required = false, className = '', }) => {
    const handleChange = (e) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };
    return (react_1.default.createElement("div", { className: `mb-4 ${className}` },
        label && (react_1.default.createElement("label", { className: "block text-sm font-medium text-gray-700 mb-2" },
            label,
            required && react_1.default.createElement("span", { className: "text-red-500 ml-1" }, "*"))),
        react_1.default.createElement("input", { type: type, placeholder: placeholder, value: value, onChange: handleChange, disabled: disabled, required: required, className: `
          w-full px-4 py-2 border rounded-lg
          focus:outline-none focus:ring-2 focus:ring-blue-500
          ${error ? 'border-red-500' : 'border-gray-300'}
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
        ` }),
        error && (react_1.default.createElement("p", { className: "mt-1 text-sm text-red-500" }, error))));
};
exports.Input = Input;
//# sourceMappingURL=Input.js.map