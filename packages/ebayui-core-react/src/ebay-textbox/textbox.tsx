/* eslint-disable jsx-a11y/no-autofocus */
import React, {
    cloneElement,
    ComponentProps,
    FC,
    Ref,
    ChangeEvent,
    FocusEvent,
    KeyboardEvent,
    MouseEvent,
    SyntheticEvent,
    useEffect,
    useState,
    LegacyRef,
    useRef,
} from "react";
import classNames from "classnames";
import { findComponent, withForwardRef } from "../common/component-utils";
import EbayTextboxPostfixIcon from "./postfix-icon";
import EbayTextboxPostfixText from "./postfix-text";
import EbayTextboxPrefixIcon from "./prefix-icon";
import EbayTextboxPrefixText from "./prefix-text";
import { FloatingLabel } from "../common/floating-label-utils/floating-label";
import {
    EbayChangeEventHandler,
    EbayEventHandler,
    EbayFocusEventHandler,
    EbayKeyboardEventHandler,
    EbayMouseEventHandler,
} from "../common/event-utils/types";
import type { Size } from "./types";

export const isControlled = (value?: unknown): boolean => typeof value !== "undefined";

type TextInputProps = ComponentProps<"input"> & ComponentProps<"textarea">;

export type TextboxEventProps = { value: string };
export type EbayTextboxProps = {
    fluid?: boolean;
    invalid?: boolean;
    multiline?: boolean;
    defaultValue?: string;
    inputSize?: Size;
    floatingLabel?: string;
    floatingLabelStatic?: boolean;
    onChange?: EbayChangeEventHandler<HTMLTextAreaElement & HTMLInputElement, TextboxEventProps>;
    onInputChange?: EbayChangeEventHandler<HTMLTextAreaElement & HTMLInputElement, TextboxEventProps>;
    onFocus?: EbayFocusEventHandler<HTMLTextAreaElement & HTMLInputElement, TextboxEventProps>;
    onBlur?: EbayFocusEventHandler<HTMLTextAreaElement & HTMLInputElement, TextboxEventProps>;
    onKeyPress?: EbayKeyboardEventHandler<HTMLTextAreaElement & HTMLInputElement, TextboxEventProps>;
    onKeyUp?: EbayKeyboardEventHandler<HTMLTextAreaElement & HTMLInputElement, TextboxEventProps>;
    onKeyDown?: EbayKeyboardEventHandler<HTMLTextAreaElement & HTMLInputElement, TextboxEventProps>;
    onInvalid?: EbayEventHandler<HTMLTextAreaElement & HTMLInputElement, TextboxEventProps>;
    /** @deprecated Floating labels no longer initialize; this fires on mount and update */
    onFloatingLabelInit?: () => void;
    onButtonClick?: EbayKeyboardEventHandler<HTMLInputElement, TextboxEventProps> &
        EbayMouseEventHandler<HTMLInputElement, TextboxEventProps>;
    forwardedRef?: Ref<HTMLTextAreaElement | HTMLInputElement>;
    inputRef?: Ref<HTMLTextAreaElement | HTMLInputElement>;
    /** @deprecated A label over a textarea is opaque without it */
    opaqueLabel?: boolean;
} & Omit<TextInputProps, "onFocus" | "onBlur" | "onChange" | "onKeyPress" | "onKeyUp" | "onKeyDown" | "onInvalid">;

const EbayTextbox: FC<EbayTextboxProps> = ({
    type = "text",
    invalid,
    fluid,
    multiline,
    onChange = () => {},
    onInputChange = () => {},
    onFocus = () => {},
    onBlur = () => {},
    onKeyPress = () => {},
    onKeyUp = () => {},
    onKeyDown = () => {},
    onInvalid = () => {},
    onFloatingLabelInit = () => {},
    onButtonClick = () => {},
    autoFocus,
    defaultValue = "",
    value: controlledValue,
    forwardedRef,
    inputRef,
    inputSize = "default",
    floatingLabel: floatingLabelText,
    floatingLabelStatic,
    children,
    placeholder,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    opaqueLabel,
    ...rest
}) => {
    const oldValue = useRef(defaultValue);
    const [inputValue, setInputValue] = useState(defaultValue);
    const handleFocus = (event?: FocusEvent<HTMLInputElement & HTMLTextAreaElement>) => {
        oldValue.current = event?.target?.value;
        onFocus(event, { value: event?.target?.value || defaultValue });
    };

    const handleBlur = (event: FocusEvent<HTMLInputElement & HTMLTextAreaElement>) => {
        const newValue = event.target?.value;
        onBlur(event, { value: newValue });
        if (newValue !== oldValue.current) {
            onChange(event, { value: newValue });
            oldValue.current = newValue;
        }
    };

    const handleKeyPress = (event?: KeyboardEvent<HTMLInputElement & HTMLTextAreaElement>) => {
        const textbox = event.target as HTMLInputElement & HTMLTextAreaElement;
        onKeyPress(event, { value: textbox?.value });
    };
    const handleKeyUp = (event?: KeyboardEvent<HTMLInputElement & HTMLTextAreaElement>) => {
        const textbox = event.target as HTMLInputElement & HTMLTextAreaElement;
        onKeyUp(event, { value: textbox?.value });
    };
    const handleKeyDown = (event?: KeyboardEvent<HTMLInputElement & HTMLTextAreaElement>) => {
        const textbox = event.target as HTMLInputElement & HTMLTextAreaElement;
        onKeyDown(event, { value: textbox?.value });
    };

    const handleInvalid = (event?: SyntheticEvent<HTMLInputElement & HTMLTextAreaElement>) => {
        const textbox = event.target as HTMLInputElement & HTMLTextAreaElement;
        onInvalid(event, { value: textbox?.value });
    };

    const handleButtonClick = (event?: KeyboardEvent<HTMLInputElement> & MouseEvent<HTMLInputElement>) => {
        onButtonClick(event, { value: inputValue });
    };

    useEffect(() => {
        if (autoFocus) {
            handleFocus();
        }
    }, []);

    const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement & HTMLInputElement>) => {
        const newValue = e.target?.value;

        setInputValue(newValue);

        onInputChange(e, { value: newValue });
    };

    const Input = multiline ? "textarea" : "input";
    const Wrapper = fluid ? "div" : "span";

    const prefixIcon = findComponent(children, EbayTextboxPrefixIcon);
    const prefixText = findComponent(children, EbayTextboxPrefixText);
    const prefixId = prefixText?.props?.id;
    const postfixIcon = findComponent(children, EbayTextboxPostfixIcon);
    const postfixText = findComponent(children, EbayTextboxPostfixText);
    const postfixId = postfixText?.props?.id;

    const wrapperClassName = classNames("textbox", rest.className, {
        "textbox--fluid": fluid,
        "textbox--large": inputSize === "large",
        /** start remove after `:has` support */
        "textbox--disabled": rest.disabled,
        "textbox--invalid": invalid,
        "textbox--readonly": rest.readOnly,
        /** end remove after `:has` support */
    });

    return (
        <FloatingLabel
            text={floatingLabelText}
            htmlFor={rest.id}
            static={floatingLabelStatic || type === "date"}
            containerTagName={fluid ? "div" : "span"}
            onMount={onFloatingLabelInit}
        >
            <Wrapper className={wrapperClassName}>
                {prefixIcon}
                {prefixText}
                <Input
                    aria-describedby={[prefixId, postfixId].filter(Boolean).join(" ") || undefined}
                    {...rest}
                    className="textbox__control"
                    type={type}
                    aria-invalid={invalid}
                    value={isControlled(controlledValue) ? controlledValue : inputValue}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    onFocus={handleFocus}
                    onKeyPress={handleKeyPress}
                    onKeyUp={handleKeyUp}
                    onKeyDown={handleKeyDown}
                    onInvalid={handleInvalid}
                    autoFocus={autoFocus}
                    ref={(inputRef || forwardedRef) as LegacyRef<HTMLTextAreaElement> & LegacyRef<HTMLInputElement>}
                    // Skin needs a placeholder to tell when the control is empty
                    placeholder={placeholder ?? (floatingLabelText ? " " : undefined)}
                />
                {postfixText}
                {postfixIcon &&
                    cloneElement(postfixIcon, {
                        ...postfixIcon.props,
                        onClick: (e) => {
                            const { onClick: iconClick = () => {} } = postfixIcon.props;
                            iconClick(e);
                            handleButtonClick(e);
                        },
                    })}
            </Wrapper>
        </FloatingLabel>
    );
};

export default withForwardRef<EbayTextboxProps>(EbayTextbox);
