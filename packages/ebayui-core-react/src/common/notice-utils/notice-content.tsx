import React, { FC, ReactNode } from "react";
import cx from "classnames";

export type NoticeContentProps = {
    type: "inline" | "section" | "page" | "education";
    className?: string;
    children?: ReactNode;
};

const NoticeContent: FC<NoticeContentProps> = ({ className, type, children }) => (
    <div className={cx(className, `${type}-notice__main`)}>{children}</div>
);

export default NoticeContent;
