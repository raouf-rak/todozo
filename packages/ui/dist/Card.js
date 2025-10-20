"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Card = void 0;
const react_1 = __importDefault(require("react"));
const Card = ({ children, title, className = '', padding = 'md', }) => {
    const paddingStyles = {
        none: '',
        sm: 'p-3',
        md: 'p-6',
        lg: 'p-8',
    };
    return (react_1.default.createElement("div", { className: `bg-white rounded-lg shadow-lg ${paddingStyles[padding]} ${className}` },
        title && (react_1.default.createElement("h3", { className: "text-xl font-bold text-gray-900 mb-4" }, title)),
        children));
};
exports.Card = Card;
//# sourceMappingURL=Card.js.map