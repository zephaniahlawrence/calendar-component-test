const template = document.createElement('template');
template.innerHTML = `
    <style>
        .calendar-datetime-input-form {
            anchor-name: --calendar-datetime-input-form;
            position:relative;
            display:flex;
            width:fit-content;
            max-height:29px;
            border:2px solid black;
            border-radius:4px;
            padding:0px;
            align-items: center;
            background:none;
            overflow:hidden;
        }

        .calendar-datetime-input-textfield {
            background:rgba(255, 255, 255, .87);
            backdrop-filter: blur(8px) contrast(87%) brightness(94%);
            field-sizing: content;
            min-width:224px;
            width:fit-content;
            max-width:294px;
            min-height:29px;
            border:2px none black;
            border-radius:4px;
            padding:8px;
            padding-right:108px;
            overflow:hidden;
            z-index:0;
        }

        .calendar-datetime-input-button-group {
            position:absolute;
            display:flex;
            right:0px;
            min-height:100%;
            height:100%;
            background:none;
            border: 2px solid black;
            border-right:0px none transparent;
            border-radius:4px;
            align-items:center;
            /* background:rgba(255, 255, 255, .87); */
            overflow:hidden;
        }

        button.calendar-datetime-input-button {
            transition: all .24s ease-out;
        }
        button.calendar-datetime-input-button:hover {
            background:pink !important;
            transform: scale(1.024, 1.024);
        }


        .calendar-toggle-button {
            display:flex;
            width:fit-content;
            min-height:100%;
            height:100%;
            background:none;
            border:0px none transparent;
            /* border-inline:2px none black; */
            align-items:center;
            padding:0px;
            padding-inline:4px;
        }

        .calendar-clearinput-button {
            display:flex;
            width:fit-content;
            min-height:100%;
            height:100%;
            background:none;
            border:0px none transparent;
            border-inline:2px solid black;
            align-items:center;
            padding:0px;
            padding-inline:4px;
            overflow:hidden;
        }

        .calendar-submitinput-button {
            display:flex;
            width:fit-content;
            min-height:100%;
            height:100%;
            background:none;
            border:none;
            border-left:0px none black;
            align-items:center;
            padding:0px;
            padding-inline:4px;
            overflow:hidden;
        }


        .calendar-window {
            position:absolute;
            position-anchor: --calendar-datetime-input-form;
            position-area: bottom center;
            margin:0px;
            height:fit-content;
            background:transparent;
            border:none;
            padding:8px;
            overflow:visible;
        }

        .calendar-window:popover-open {
            display:inline-block;
     
        }

        button.calendar-directional-button {
            background:transparent !important; 
            border:none;
            transition: all .4s ease-in-out;
        }
        button.calendar-directional-button:hover {
            transform: scale(1.024, 1.024);
        }

        .time-dropdown-window {
            /* position:absolute; */
            /* position-anchor: --calendar-table; */
            /* position-area: bottom center; */
            margin-top:24px;
            display:grid;
            color:black;
            max-height:0px;
            min-width:100%;
            border-radius:8px;
            padding:0px;
            overflow:hidden;
            transition: all .4s ease-in-out;
            /* justify-self: center; */
        }

        .time-dropdown-window.active {
            display:grid;
            max-height:554px;
            padding:8px;
        }


        .time-option-list {
            display:grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            gap:8px;
            min-width:100%;
            max-height:400px;
            justify-content: space-evenly;
        }

        .time-option-button {
            /* max-height:24px; */
            background:transparent;
            border:1px solid rgba(255, 255, 255, .24);
            border-radius:4px;
            box-shadow: 0 0 4px rgba(0, 0, 0, .42);
            padding:8px;
            transition: all .4s ease-in-out;
        }
        .time-option-button:hover {
            background:pink !important;
            transform: scale(1.024, 1.024);
        }


        table.calendar-table {
            anchor-name: --calendar-table;
            table-layout: fixed;
            min-width:364px;
            width:364px;
            max-width:364px;
            min-height:324px;
            height:324px;
            max-height:324px;
            background:transparent;
            backdrop-filter: blur(8px) contrast(94%);
            border:1px solid rgba(255, 255, 255, .17);
            border-radius:8px;
            box-shadow: 0 0 8px rgba(0, 0, 0, .87); 
            border-spacing: 8px;
            padding:8px;
            justify-self:center;
        }

        tbody.calendar-day-selector {
        }

        th.calendar-month-title {
            border:3px solid black;
            border-radius:4px;
            padding:0px;
        }
        th {
            text-align:center;
        }

        tr {
            min-height:34px;
            height:34px;
            max-height:34px;
        }
        td.calendar-current-month-cell {
            background:transparent;
            backdrop-filter: blur(8px) contrast(94%);
            border:1px none rgba(255, 255, 255, .17);
            border-radius:8px;
            transition: all .4s ease-out;
            text-align:center;
        }

        td.calendar-current-month-cell:hover {
            background:pink;
            border:1px solid rgba(255, 255, 255, .17);
            box-shadow: 0 0 8px rgba(0, 0, 0, .24);
            transform: scale(1.024);
        }

        td.calendar-outside-month-cell {
            color: darkgray;
            background:transparent;
            backdrop-filter: blur(8px) contrast(94%);
            border:1px none rgba(255, 255, 255, .17);
            border-radius:8px;
            box-shadow: none;
            transition: all .24s ease-out;
            text-align:center;
        }
    </style>

    <form popovertarget="calendar-window" class="calendar-datetime-input-form">
        <input popovertarget="calendar-window" id="calendar-datetime-input-textfield" class="calendar-datetime-input-textfield" type="text" placeholder="Select a date and time">
        <div class="calendar-datetime-input-button-group">
            <button popovertarget="calendar-window" class="calendar-toggle-button calendar-datetime-input-button" type="button"><svg width="1.42rem" height="1.42rem"  viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M3 10H21M7 3V5M17 3V5M6.2 21H17.8C18.9201 21 19.4802 21 19.908 20.782C20.2843 20.5903 20.5903 20.2843 20.782 19.908C21 19.4802 21 18.9201 21 17.8V8.2C21 7.07989 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21Z" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg></button>
            <button class="calendar-clearinput-button calendar-datetime-input-button" type="button"><svg fill="#000000" height="1.4rem" width="1.4rem" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-31.41 -31.41 455.44 455.44" xml:space="preserve" stroke="#000000" stroke-width="9.422856"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M310.724,0.929H81.896C36.738,0.929,0,37.667,0,82.825v226.969c0,45.158,36.738,81.896,81.896,81.896h228.828 c45.157,0,81.896-36.738,81.896-81.896V82.825C392.619,37.667,355.881,0.929,310.724,0.929z M362.619,309.794 c0,28.616-23.28,51.896-51.896,51.896H81.896C53.28,361.69,30,338.41,30,309.794V82.825c0-28.615,23.28-51.896,51.896-51.896 h228.828c28.615,0,51.896,23.28,51.896,51.896V309.794z"></path> <path d="M286.559,107.182c-5.839-5.877-15.336-5.908-21.214-0.069l-66.539,66.106l-66.572-66.572 c-5.857-5.858-15.355-5.858-21.213,0c-5.858,5.858-5.858,15.355,0,21.213l66.502,66.503l-65.968,65.539 c-5.877,5.839-5.907,15.336-0.069,21.213c2.933,2.952,6.786,4.428,10.642,4.428c3.822,0,7.646-1.452,10.572-4.359l66.037-65.608 l66.073,66.073c2.929,2.929,6.768,4.394,10.606,4.394c3.838,0,7.678-1.465,10.606-4.394c5.858-5.858,5.858-15.355,0-21.213 l-66.004-66.004l66.47-66.038C292.366,122.556,292.396,113.059,286.559,107.182z"></path> </g> </g></svg></button>
            <button class="calendar-submitinput-button calendar-datetime-input-button"><svg fill="#000000" height="1.64rem" width="1.64rem" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g data-name="Layer 2"> <g data-name="checkmark-square-2"> <rect width="24" height="24" transform="rotate(180 12 12)" opacity="0"></rect> <path d="M18 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3zm1 15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1z"></path> <path d="M14.7 8.39l-3.78 5-1.63-2.11a1 1 0 0 0-1.58 1.23l2.43 3.11a1 1 0 0 0 .79.38 1 1 0 0 0 .79-.39l4.57-6a1 1 0 1 0-1.6-1.22z"></path> </g> </g> </g></svg></button>
        </div>
    </form>

    <div id="calendar-window" class="calendar-window" popover>
        <table class="calendar-table">
            <tr colspan="7">
                <th colspan="2">
                    <button class="calendar-back-button calendar-directional-button" data-direction="backward"><svg height="2rem" width="2rem" version="1.1" id="Icons" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 32.00 32.00" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <style type="text/css"> .st0{fill:none;stroke:#000000;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:10;} </style> <polyline class="st0" points="18,21 13,16 18,11 "></polyline> <path class="st0" d="M21,29H11c-4.4,0-8-3.6-8-8V11c0-4.4,3.6-8,8-8h10c4.4,0,8,3.6,8,8v10C29,25.4,25.4,29,21,29z"></path> </g></svg></button>
                </th>
                <th colspan="3" class="calendar-month-title"></th>
                <th colspan="2">
                    <button class="calendar-forward-button calendar-directional-button" data-direction="forward"><svg height="2rem" width="2rem" version="1.1" id="Icons" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <style type="text/css"> .st0{fill:none;stroke:#000000;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:10;} </style> <polyline class="st0" points="14,11 19,16 14,21 "></polyline> <path class="st0" d="M21,29H11c-4.4,0-8-3.6-8-8V11c0-4.4,3.6-8,8-8h10c4.4,0,8,3.6,8,8v10C29,25.4,25.4,29,21,29z"></path> </g></svg></button>
                </th>
            </tr>
            <tr colspan="7">
                <th>Sun</th>
                <th>Mon</th>
                <th>Tue</th>
                <th>Wed</th>
                <th>Thu</th>
                <th>Fri</th>
                <th>Sat</th>
            </tr>
            <tbody colspan="7" class="calendar-day-selector"></tbody>
        </table>

        <div class="time-dropdown-window">
            <h4 class="calendar-selected-date-display" style="text-align:center; margin-top:8px;"></h4>
            
            <h4 style="text-align:center;margin:8px;">morning</h4>
            <div class="morning-options time-option-list"></div>

            <h4 style="text-align:center;margin:8px;">afternoon</h4>
            <div class="afternoon-options time-option-list"></div>

            <h4 style="text-align:center;margin:8px;">evening</h4>
            <div class="evening-options time-option-list"></div>
        </div>
        
    </div>
`;
   
   
class datetime_component extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });

    
    shadow.appendChild(template.content.cloneNode(true));

    const calendar_window = shadow.querySelector('#calendar-window');
    const calendar_day_selector = shadow.querySelector('.calendar-day-selector');
    const calendar_day_cell = shadow.querySelector('.calendar-day-cell');
    const time_dropdown_window = shadow.querySelector('.time-dropdown-window');
    const calendar_date_time_input = shadow.querySelector('#calendar-datetime-input-textfield');
    const datetime_input = shadow.getElementById('calendar-datetime-input-textfield');
    const calendar_clearinput_button = shadow.querySelector('.calendar-clearinput-button');

    const table = shadow.querySelector('.calendar-table');

    const calendar_month_title = shadow.querySelector('.calendar-month-title');
    const calendar_back_button = shadow.querySelector('.calendar-back-button');
    const calendar_forward_button = shadow.querySelector('.calendar-forward-button');
    const selected_date_display = shadow.querySelector('.calendar-selected-date-display');
    const morning_options = shadow.querySelector('.morning-options');
    const afternoon_options = shadow.querySelector('.afternoon-options');
    const evening_options = shadow.querySelector('.evening-options');

    let submitted_date = [];

    // const now = new Date();
    let now_clone = new Date();


    let calendar_position = 1;
    let direction_operator = 'current';


    function change_month(now, operation, month_position) {
        now.setDate(1); now.setHours(8, 0, 0, 0);
        
        if (operation === 'forward') { now.setMonth(now.getMonth() + month_position); }
        else if (operation === 'backward') { now.setMonth(now.getMonth() - month_position); }
        else if (operation === 'current') { now.getMonth(); }

        calendar_month_title.innerHTML = now.toLocaleString('default', { month: 'long' });

        const current_fulldatetime = new Date(now);
        const current_month_name = new Date(now).toLocaleString('default', { month: 'long' });
        const current_month_length = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        const next_month_fulldatetime = new Date(now).setMonth(now.getMonth() + 1);
        const first_weekday = new Date(now).getDay();
        const previous_month_fulldatetime = new Date(now).setMonth(now.getMonth() - 1);
        const previous_month_length = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        const previous_month_preview_start = previous_month_length - first_weekday + 1;
        // console.log('month changed');
        // now_clone = current_fulldatetime;
        return { current_fulldatetime, current_month_name, current_month_length, next_month_fulldatetime, first_weekday, previous_month_fulldatetime, previous_month_length, previous_month_preview_start };
    }
    
    function convert_date(fulldatetime, newdate) {
        const new_fulldatetime_raw = new Date(Number(fulldatetime)).setDate(newdate);
        const fulldatetime_formatted = new Date(Number(new_fulldatetime_raw));
        return fulldatetime_formatted
    }



    function display_calendar() {
        // console.log(change_month(now_clone, direction_operator, calendar_position));

        let { current_fulldatetime, current_month_name, current_month_length, next_month_fulldatetime, first_weekday, previous_month_fulldatetime, previous_month_length, previous_month_preview_start } = change_month(now_clone, direction_operator, calendar_position);

        let calendar_day_selector_row = calendar_day_selector.insertRow(-1);
        for (let i = 0; i < first_weekday; i++) {
            const empty_cell = calendar_day_selector_row.insertCell(-1);
            Object.assign(empty_cell, { className: 'calendar-outside-month-cell', textContent: previous_month_preview_start });
            Object.assign(empty_cell.dataset, { fulldatetime: convert_date(previous_month_fulldatetime, previous_month_preview_start)});
            previous_month_preview_start++;
        }

        let week_length = calendar_day_selector_row.cells.length;
        for ( let day = 1; day <= current_month_length; day++) {

            if (week_length === 7) { calendar_day_selector_row = calendar_day_selector.insertRow(-1); week_length = 0; }

            const day_cell =  calendar_day_selector_row.insertCell(-1);
            Object.assign(day_cell, { className: 'calendar-current-month-cell', textContent: day });
            Object.assign(day_cell.dataset, { fulldatetime: convert_date(current_fulldatetime, day) });
            week_length = calendar_day_selector_row.cells.length;
        } 

        let new_month_preview_start = 1;
        while (week_length < 7) {
            const empty_cell = calendar_day_selector_row.insertCell(-1);
            Object.assign(empty_cell, { className: 'calendar-outside-month-cell', textContent: new_month_preview_start });
            Object.assign(empty_cell.dataset, { fulldatetime: convert_date(next_month_fulldatetime, new_month_preview_start) });
            week_length = calendar_day_selector_row.cells.length;
            new_month_preview_start++;
        }

        const allcells = shadow.querySelectorAll('table tbody td');
        allcells.forEach(cell => {
            const cell_fulldatetime_day = new Date(cell.dataset.fulldatetime).getDay();
            if (cell_fulldatetime_day === 0) {
                Object.assign(cell.style, { boxShadow:'none', color:'darkgray', textDecoration: 'line-through', textDecorationThickness: '2px' });
                Object.assign(cell.dataset, { availability: 0 });
            }
        });

    }


    [calendar_back_button, calendar_forward_button].forEach(button => {
        button.addEventListener('click', function(event) {
            calendar_day_selector.innerHTML = '';
            direction_operator = button.dataset.direction;
            display_calendar();
        });
    });
    // calendar_back_button.addEventListener('click', function(event) {
    //     calendar_day_selector.innerHTML = '';
    //     direction_operator = calendar_back_button.dataset.direction;
    //     display_calendar();
    // });
    // calendar_forward_button.addEventListener('click', function(event) {
    //     calendar_day_selector.innerHTML = '';
    //     direction_operator = calendar_forward_button.dataset.direction;
    //     display_calendar();
    // });


    calendar_date_time_input.addEventListener('click', function(event) { calendar_window.showPopover(); });
    calendar_clearinput_button.addEventListener('click', function(event) { calendar_date_time_input.value = ''; });






    calendar_day_selector.addEventListener('click', function(event) {

        [selected_date_display, morning_options, afternoon_options, evening_options].forEach(display => { display.innerHTML = ''; });
        // time_dropdown_window.classList.add('active');

        const targetcell = event.target;
        const selected_date = {
            "fulldatetime_earliest": new Date(event.target.dataset.fulldatetime),
            "fulldatetime_latest": new Date(event.target.dataset.fulldatetime)
        }
        // datetime_input.value = selected_date['fulldatetime'];

        // console.log(selected_date['fulldatetime_earliest']);

        // console.log(targetcell.dataset.availability);
        if (targetcell.dataset.availability === '0') { datetime_input.value = 'no availability'; selected_date_display.textContent = datetime_input.value; return; }

        time_dropdown_window.classList.add('active');

        datetime_input.value = Intl.DateTimeFormat('en-US', { dateStyle: 'full' }).format(selected_date['fulldatetime_earliest']);
        selected_date_display.textContent = datetime_input.value;

        const earliest = selected_date['fulldatetime_earliest'];
        const latest = new Date(selected_date['fulldatetime_latest'].setHours(19, 0, 0, 0));

        const availability = { "earliest": earliest, "latest": latest };

        let iterative_time = availability['earliest'];
        
        while (iterative_time < availability['latest']) {
            if (submitted_date.includes(iterative_time.toISOString())) { console.log('24'); return; }
            const option = document.createElement('button');
            // option.textContent = iterative_time;
            // option.textContent = Intl.DateTimeFormat('en-US', { dateStyle: 'full' }).format(iterative_time) + ` ${iterative_time.toLocaleTimeString()}`;
            option.textContent =`${(iterative_time.toLocaleTimeString()).replace(/:00\s/, " ")}`;
            Object.assign(option, { id: iterative_time.toISOString(), className: 'time-option-button' });
            option.dataset.time = iterative_time.toLocaleTimeString();
            const morning_cutoff = 8;
            const afternoon_cutoff = 12;
            const evening_cutoff = 16;
            // console.log(iterative_time);
            if ((iterative_time.getHours() >= morning_cutoff) && (iterative_time.getHours() < afternoon_cutoff)) { morning_options.appendChild(option)}
            else if ((iterative_time.getHours() >= afternoon_cutoff) && (iterative_time.getHours() < evening_cutoff)) { afternoon_options.appendChild(option)}
            else if ((iterative_time.getHours() >= evening_cutoff) && (iterative_time.getHours() <= 18)) { evening_options.appendChild(option) }
            // time_dropdown_window.appendChild(option);
            // console.log(iterative_time);
            iterative_time.setMinutes(iterative_time.getMinutes() + 30);

            option.addEventListener('click', function(event){
                calendar_window.hidePopover();

                // option.remove();
                const final_fulldatetime = Intl.DateTimeFormat('en-US', { dateStyle: 'full' }).format(selected_date['fulldatetime_earliest']) + ` ${option.dataset.time}`;
                const currentIso = new Date(final_fulldatetime).toISOString();
                datetime_input.value = final_fulldatetime;

                if (submitted_date.includes(currentIso)){
                    // const target = document.querySelector(`#${currentIso}`);
                    // console.log(target);
                    const target = event.target;
                    target.remove();
                    datetime_input.value = 'date not available';
                    console.log('24');
                    return;
                }
                submitted_date.push(currentIso);

                console.log(submitted_date);

            })
        }
    });

    display_calendar();
  }
}

customElements.define("datetime-component", datetime_component);
   



































    // // shadow.appendChild(container);

    // function get_selectors(){
        
    //     const calendar_window = document.querySelector('#calendar-window');
    //     const calendar_day_selector = document.querySelector('.calendar-day-selector');
    //     const calendar_day_cell = document.querySelector('.calendar-day-cell');
    //     const time_dropdown_window = document.querySelector('.time-dropdown-window');
    //     const calendar_date_time_input = document.querySelector('#calendar-datetime-input-textfield');
    //     const datetime_input = document.getElementById('calendar-datetime-input-textfield');
    //     const calendar_clearinput_button = document.querySelector('.calendar-clearinput-button');

    //     const table = document.querySelector('.calendar-table');

    //     const calender_month_title = document.querySelector('.calender-month-title');
    //     const calendar_back_button = document.querySelector('.calendar-back-button');
    //     const calendar_forward_button = document.querySelector('.calendar-forward-button');
    //     const selected_date_display = document.querySelector('.calendar-selected-date-display');
    //     const morning_options = document.querySelector('.morning-options');
    //     const afternoon_options = document.querySelector('.afternoon-options');
    //     const evening_options = document.querySelector('.evening-options');

    //     return {
    //         calendar_window,
    //         calendar_day_selector,
    //         calendar_day_cell,
    //         time_dropdown_window,
    //         calendar_date_time_input,
    //         datetime_input,
    //         calendar_clearinput_button,
    //         table,
    //         calender_month_title,
    //         calendar_back_button,
    //         calendar_forward_button,
    //         selected_date_display,
    //         morning_options,
    //         afternoon_options,
    //         evening_options
    //     };
    // }




    // const selectors = get_selectors();
    // console.log(selectors);

    // selectors.forEach(selector => {
    //     shadow.appendChild(selector);
    // })