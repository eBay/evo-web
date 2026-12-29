import React, { FC, ReactNode, useLayoutEffect } from "react";
import classNames from "classnames";

type FloatingLabelProps = {
    text?: string;
    htmlFor?: string;
    static?: boolean;
    containerTagName?: "span" | "div";
    onMount?: () => void;
    children?: ReactNode;
};

export const FloatingLabel: FC<FloatingLabelProps> = ({
    text,
    htmlFor,
    static: isStatic,
    containerTagName: Container = "span",
    onMount = () => {},
    children,
}) => {
    useLayoutEffect(() => {
        if (text && !isStatic) {
            onMount();
        }
    }, [text, isStatic]);

    if (!text) {
        return <>{children}</>;
    }

    return (
        <Container className="floating-label">
            <label
                htmlFor={htmlFor}
                className={classNames("floating-label__label", { "floating-label__label--static": isStatic })}
            >
                {text}
            </label>
            {children}
        </Container>
    );
};
