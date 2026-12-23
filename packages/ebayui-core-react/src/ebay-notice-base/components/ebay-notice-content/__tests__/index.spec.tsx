import React from "react";
import { render } from "@testing-library/react";
import NoticeContent from "../../../../common/notice-utils/notice-content";

describe("<NoticeContent>", () => {
    it("renders inline content in a <div> so it can hold paragraphs", () => {
        const wrapper = render(
            <NoticeContent type="inline">
                <p>I am a notice!</p>
            </NoticeContent>,
        );
        expect(wrapper.container.querySelector("p")!.parentElement!.tagName).toBe("DIV");
    });
});
