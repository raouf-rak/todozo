import React from 'react';
export interface InputProps {
    type?: 'text' | 'email' | 'password' | 'number' | 'date';
    placeholder?: string;
    value?: string;
    onChange?: (value: string) => void;
    label?: string;
    error?: string;
    disabled?: boolean;
    required?: boolean;
    className?: string;
}
export declare const Input: React.FC<InputProps>;
//# sourceMappingURL=Input.d.ts.map