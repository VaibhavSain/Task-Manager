import React from "react";
import dateIcon from "../assets/calendar.svg";
import plusIcon from "../assets/plus.svg";
import filterIcon from "../assets/filter.svg";
function Header() {
  return (
    <div className="h-[10rem] flex flex-row w-[90%] rounded-3xl border-b-4 border-gray-300  bg-red-400">
      <div className="flex flex-col gap-2 pl-8 pt-6">
        <span className="flex flex-row">
          <img src={dateIcon} className="h-[1.50rem]  mr-2" alt="dateIcon" />
          <p className="text-[rgba(0,0,0,0.5)]">Monday,June 14</p>
        </span>
        <h1 className="text-4xl font-medium">Task Manager</h1>
        <p className="text-[rgba(0,0,0,0.5)]">
          A simple workspace for creating, updating, deleting, and filtering
          tasks by status.
        </p>
      </div>
      <span>
        <button className="bg-white flex items-center gap-2 h-[2rem] w-[10rem] px-2">
          <img
            src={filterIcon}
            alt="filterIcon"
            className="h-[1.2rem] w-[1.2rem]"
          />
          Filter
        </button>
        <button className="bg-white flex items-center gap-2 h-[2rem] w-[10rem] px-2">
          <img src={plusIcon} alt="Plus" className="h-[1.2rem] w-[1.2rem]" />
          <span>New Task</span>
        </button>
      </span>
    </div>
  );
}

export default Header;
