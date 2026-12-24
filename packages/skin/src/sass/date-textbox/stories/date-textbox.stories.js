export default { title: "Skin/Date Textbox" };

export const base = () => `
<span class="date-textbox">
    <span class="textbox">
        <input aria-label="Date Textbox demo" class="textbox__control" placeholder="YYYY-MM-DD" type="text" />
        <button class="icon-button icon-button--transparent" type="button" aria-label="Calendar">
            <svg aria-hidden="true" class="icon icon--24" width="16" height="16">
                <use href="#icon-calendar-24"></use>
            </svg>
        </button>
    </span>
    <div class="date-textbox__popover" hidden>
        <div class="calendar">
            <div class="calendar__header">
                <div class="calendar__header--inner">
                    <button
                        class="icon-button icon-button--small icon-button--transparent"
                        aria-label="Previous month, July 2023"
                    >
                        <svg aria-hidden="true" class="icon icon--24">
                            <use href="#icon-chevron-left-24"></use>
                        </svg>
                    </button>
                    <h3>August 2023</h3>
                    <h3>September 2023</h3>
                    <button
                        class="icon-button icon-button--small icon-button--transparent"
                        aria-label="Next month, October 2023"
                    >
                        <svg aria-hidden="true" class="icon icon--24">
                            <use href="#icon-chevron-right-24"></use>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="calendar__body">
                <div class="calendar__month">
                    <table>
                        <caption>August 2023</caption>
                        <thead>
                            <tr>
                                <th>Su</th>
                                <th>Mo</th>
                                <th>Tu</th>
                                <th>We</th>
                                <th>Th</th>
                                <th>Fr</th>
                                <th>Sa</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colspan="2"></td>
                                <td>
                                    <button disabled>1</button>
                                </td>
                                <td>
                                    <button disabled>2</button>
                                </td>
                                <td>
                                    <button disabled>3</button>
                                </td>
                                <td>
                                    <button disabled>4</button>
                                </td>
                                <td>
                                    <button disabled>5</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button disabled>6</button>
                                </td>
                                <td>
                                    <button disabled>7</button>
                                </td>
                                <td>
                                    <button disabled>8</button>
                                </td>
                                <td>
                                    <button disabled>9</button>
                                </td>
                                <td>
                                    <button disabled>10</button>
                                </td>
                                <td>
                                    <button disabled>11</button>
                                </td>
                                <td>
                                    <button disabled>12</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button disabled>13</button>
                                </td>
                                <td>
                                    <button aria-current="date">14</button>
                                </td>
                                <td>
                                    <button>15</button>
                                </td>
                                <td>
                                    <button>16</button>
                                </td>
                                <td>
                                    <button>17</button>
                                </td>
                                <td>
                                    <button>18</button>
                                </td>
                                <td>
                                    <button>19</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>20</button>
                                </td>
                                <td>
                                    <button>21</button>
                                </td>
                                <td>
                                    <button>22</button>
                                </td>
                                <td>
                                    <button>23</button>
                                </td>
                                <td>
                                    <button>24</button>
                                </td>
                                <td>
                                    <button>25</button>
                                </td>
                                <td>
                                    <button>26</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>27</button>
                                </td>
                                <td>
                                    <button>28</button>
                                </td>
                                <td>
                                    <button>29</button>
                                </td>
                                <td>
                                    <button>30</button>
                                </td>
                                <td>
                                    <button>31</button>
                                </td>
                                <td colspan="2"></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="calendar__month">
                    <table>
                        <caption>September 2023</caption>
                        <thead>
                            <tr>
                                <th>Su</th>
                                <th>Mo</th>
                                <th>Tu</th>
                                <th>We</th>
                                <th>Th</th>
                                <th>Fr</th>
                                <th>Sa</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colspan="5"></td>
                                <td>
                                    <button>1</button>
                                </td>
                                <td>
                                    <button>2</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>3</button>
                                </td>
                                <td>
                                    <button>4</button>
                                </td>
                                <td>
                                    <button>5</button>
                                </td>
                                <td>
                                    <button>6</button>
                                </td>
                                <td>
                                    <button>7</button>
                                </td>
                                <td>
                                    <button>8</button>
                                </td>
                                <td>
                                    <button>9</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>10</button>
                                </td>
                                <td>
                                    <button>11</button>
                                </td>
                                <td>
                                    <button>12</button>
                                </td>
                                <td>
                                    <button>13</button>
                                </td>
                                <td>
                                    <button>14</button>
                                </td>
                                <td>
                                    <button>15</button>
                                </td>
                                <td>
                                    <button>16</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>17</button>
                                </td>
                                <td>
                                    <button>18</button>
                                </td>
                                <td>
                                    <button>19</button>
                                </td>
                                <td>
                                    <button>20</button>
                                </td>
                                <td>
                                    <button>21</button>
                                </td>
                                <td>
                                    <button>22</button>
                                </td>
                                <td>
                                    <button>23</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>24</button>
                                </td>
                                <td>
                                    <button>25</button>
                                </td>
                                <td>
                                    <button>26</button>
                                </td>
                                <td>
                                    <button>27</button>
                                </td>
                                <td>
                                    <button>28</button>
                                </td>
                                <td>
                                    <button>29</button>
                                </td>
                                <td>
                                    <button>30</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</span>
`;

export const disabled = () => `
<span class="date-textbox">
    <span class="textbox textbox--disabled">
        <input aria-label="Date Textbox demo" class="textbox__control" placeholder="YYYY-MM-DD" type="text" disabled />
        <button class="icon-button icon-button--transparent" type="button" aria-label="Calendar" disabled>
            <svg aria-hidden="true" class="icon icon--24" width="16" height="16">
                <use href="#icon-calendar-24"></use>
            </svg>
        </button>
    </span>
</span>
`;

export const textSpacing = () => `
<span class="date-textbox demo-a11y-text-spacing">
    <span class="textbox">
        <input aria-label="Date Textbox demo" class="textbox__control" placeholder="YYYY-MM-DD" type="text" />
        <button class="icon-button icon-button--transparent" type="button" aria-label="Calendar">
            <svg aria-hidden="true" class="icon icon--24" width="16" height="16">
                <use href="#icon-calendar-24"></use>
            </svg>
        </button>
    </span>
</span>
`;

export const range = () => `
<span class="date-textbox">
    <span class="textbox">
        <input aria-label="Start date" class="textbox__control" placeholder="YYYY-MM-DD" type="text" />
    </span>
    <span class="textbox">
        <input aria-label="End date" class="textbox__control" placeholder="YYYY-MM-DD" type="text" />
        <button class="icon-button icon-button--transparent" type="button" aria-label="Calendar">
            <svg aria-hidden="true" class="icon icon--24" width="16" height="16">
                <use href="#icon-calendar-24"></use>
            </svg>
        </button>
    </span>
    <div class="date-textbox__popover" hidden>
        <div class="calendar">
            <div class="calendar__header">
                <div class="calendar__header--inner">
                    <button
                        class="icon-button icon-button--small icon-button--transparent"
                        aria-label="Previous month, July 2023"
                    >
                        <svg aria-hidden="true" class="icon icon--24">
                            <use href="#icon-chevron-left-24"></use>
                        </svg>
                    </button>
                    <h3>August 2023</h3>
                    <h3>September 2023</h3>
                    <button
                        class="icon-button icon-button--small icon-button--transparent"
                        aria-label="Next month, October 2023"
                    >
                        <svg aria-hidden="true" class="icon icon--24">
                            <use href="#icon-chevron-right-24"></use>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="calendar__body">
                <div class="calendar__month">
                    <table>
                        <caption>August 2023</caption>
                        <thead>
                            <tr>
                                <th>Su</th>
                                <th>Mo</th>
                                <th>Tu</th>
                                <th>We</th>
                                <th>Th</th>
                                <th>Fr</th>
                                <th>Sa</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colspan="2"></td>
                                <td>
                                    <button disabled>1</button>
                                </td>
                                <td>
                                    <button disabled>2</button>
                                </td>
                                <td>
                                    <button disabled>3</button>
                                </td>
                                <td>
                                    <button disabled>4</button>
                                </td>
                                <td>
                                    <button disabled>5</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button disabled>6</button>
                                </td>
                                <td>
                                    <button disabled>7</button>
                                </td>
                                <td>
                                    <button disabled>8</button>
                                </td>
                                <td>
                                    <button disabled>9</button>
                                </td>
                                <td>
                                    <button disabled>10</button>
                                </td>
                                <td>
                                    <button disabled>11</button>
                                </td>
                                <td>
                                    <button disabled>12</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button disabled>13</button>
                                </td>
                                <td>
                                    <button aria-current="date">14</button>
                                </td>
                                <td>
                                    <button>15</button>
                                </td>
                                <td>
                                    <button>16</button>
                                </td>
                                <td>
                                    <button>17</button>
                                </td>
                                <td>
                                    <button>18</button>
                                </td>
                                <td>
                                    <button>19</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>20</button>
                                </td>
                                <td>
                                    <button>21</button>
                                </td>
                                <td>
                                    <button>22</button>
                                </td>
                                <td>
                                    <button>23</button>
                                </td>
                                <td>
                                    <button>24</button>
                                </td>
                                <td>
                                    <button>25</button>
                                </td>
                                <td>
                                    <button>26</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>27</button>
                                </td>
                                <td>
                                    <button>28</button>
                                </td>
                                <td>
                                    <button>29</button>
                                </td>
                                <td>
                                    <button>30</button>
                                </td>
                                <td>
                                    <button>31</button>
                                </td>
                                <td colspan="2"></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="calendar__month">
                    <table>
                        <caption>September 2023</caption>
                        <thead>
                            <tr>
                                <th>Su</th>
                                <th>Mo</th>
                                <th>Tu</th>
                                <th>We</th>
                                <th>Th</th>
                                <th>Fr</th>
                                <th>Sa</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colspan="5"></td>
                                <td>
                                    <button>1</button>
                                </td>
                                <td>
                                    <button>2</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>3</button>
                                </td>
                                <td>
                                    <button>4</button>
                                </td>
                                <td>
                                    <button>5</button>
                                </td>
                                <td>
                                    <button>6</button>
                                </td>
                                <td>
                                    <button>7</button>
                                </td>
                                <td>
                                    <button>8</button>
                                </td>
                                <td>
                                    <button>9</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>10</button>
                                </td>
                                <td>
                                    <button>11</button>
                                </td>
                                <td>
                                    <button>12</button>
                                </td>
                                <td>
                                    <button>13</button>
                                </td>
                                <td>
                                    <button>14</button>
                                </td>
                                <td>
                                    <button>15</button>
                                </td>
                                <td>
                                    <button>16</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>17</button>
                                </td>
                                <td>
                                    <button>18</button>
                                </td>
                                <td>
                                    <button>19</button>
                                </td>
                                <td>
                                    <button>20</button>
                                </td>
                                <td>
                                    <button>21</button>
                                </td>
                                <td>
                                    <button>22</button>
                                </td>
                                <td>
                                    <button>23</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <button>24</button>
                                </td>
                                <td>
                                    <button>25</button>
                                </td>
                                <td>
                                    <button>26</button>
                                </td>
                                <td>
                                    <button>27</button>
                                </td>
                                <td>
                                    <button>28</button>
                                </td>
                                <td>
                                    <button>29</button>
                                </td>
                                <td>
                                    <button>30</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</span>
`;

export const field = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label" for="field">Purchase date</label>
        <span class="textbox">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="MM/DD/YYYY">
                    <input id="field" class="date-textbox__input" aria-describedby="field-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" />
                    <span id="field-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldPartlyTyped = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label" for="field-typed">Purchase date</label>
        <span class="textbox">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="12/0D/YYYY">
                    <input id="field-typed" class="date-textbox__input" aria-describedby="field-typed-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/0" />
                    <span id="field-typed-format" hidden>MM/DD/YYYY</span>
                    <span class="date-textbox__ghost" aria-hidden="true"><span>12/0</span>D/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldInvalid = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label floating-label__label--invalid" for="field-invalid">Purchase date</label>
        <span class="textbox textbox--invalid">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="99/99/9999">
                    <input id="field-invalid" class="date-textbox__input" aria-describedby="field-invalid-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="99/99/9999" aria-invalid="true" />
                    <span id="field-invalid-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldDisabled = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label floating-label__label--disabled" for="field-disabled">Purchase date</label>
        <span class="textbox textbox--disabled">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="MM/DD/YYYY">
                    <input id="field-disabled" class="date-textbox__input" aria-describedby="field-disabled-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" disabled />
                    <span id="field-disabled-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar" disabled>
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldRange = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label" for="field-range-start">Purchase dates</label>
        <span class="textbox" role="group" aria-label="Purchase dates">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="MM/DD/YYYY">
                    <input id="field-range-start" class="date-textbox__input" aria-label="Start" aria-describedby="field-range-start-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" />
                    <span id="field-range-start-format" hidden>MM/DD/YYYY</span>
                </span>
                <span class="date-textbox__separator" aria-hidden="true"> — </span>
                <span class="date-textbox__field" data-size="MM/DD/YYYY">
                    <input id="field-range-end" class="date-textbox__input" aria-label="End" aria-describedby="field-range-end-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" />
                    <span id="field-range-end-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldRangeRTL = () => `
<div dir="rtl">
    <span class="date-textbox">
        <span class="floating-label">
            <label class="floating-label__label" for="field-range-rtl-start">Purchase dates</label>
            <span class="textbox" role="group" aria-label="Purchase dates">
                <span class="textbox__control date-textbox__value">
                    <span class="date-textbox__field" data-size="12/08/2024">
                        <input id="field-range-rtl-start" class="date-textbox__input" aria-label="Start" aria-describedby="field-range-rtl-start-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/08/2024" />
                        <span id="field-range-rtl-start-format" hidden>MM/DD/YYYY</span>
                    </span>
                    <span class="date-textbox__separator" aria-hidden="true"> — </span>
                    <span class="date-textbox__field" data-size="12/25/2024">
                        <input id="field-range-rtl-end" class="date-textbox__input" aria-label="End" aria-describedby="field-range-rtl-end-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/25/2024" />
                        <span id="field-range-rtl-end-format" hidden>MM/DD/YYYY</span>
                    </span>
                </span>
                <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                    <svg aria-hidden="true" class="icon icon--24">
                        <use href="#icon-calendar-24"></use>
                    </svg>
                </button>
            </span>
        </span>
    </span>
</div>
`;

export const fieldRangeTextSpacing = () => `
<span class="date-textbox demo-a11y-text-spacing">
    <span class="floating-label">
        <label class="floating-label__label" for="field-range-spacing-start">Purchase dates</label>
        <span class="textbox" role="group" aria-label="Purchase dates">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="12/08/2024">
                    <input id="field-range-spacing-start" class="date-textbox__input" aria-label="Start" aria-describedby="field-range-spacing-start-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/08/2024" />
                    <span id="field-range-spacing-start-format" hidden>MM/DD/YYYY</span>
                </span>
                <span class="date-textbox__separator" aria-hidden="true"> — </span>
                <span class="date-textbox__field" data-size="12/DD/YYYY">
                    <input id="field-range-spacing-end" class="date-textbox__input" aria-label="End" aria-describedby="field-range-spacing-end-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/" />
                    <span id="field-range-spacing-end-format" hidden>MM/DD/YYYY</span>
                    <span class="date-textbox__ghost" aria-hidden="true"><span>12/</span>DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;
