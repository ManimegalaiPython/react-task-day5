import React, { useState } from "react";

/* Day 5 Tasks */
import Task1_Counter from "./components/day5/Task1_Counter";
import Task2_DisableDecrement from "./components/day5/Task2_DisableDecrement";
import Task3_CountLimit from "./components/day5/Task3_CountLimit";
import Task4_ToggleTextColor from "./components/day5/Task4_ToggleTextColor";
import Task5_Greeting from "./components/day5/Task5_Greeting";
import Task6_InputLength from "./components/day5/Task6_InputLength";
import Task7_LimitInput from "./components/day5/Task7_LimitInput";
import Task8_RemainingChars from "./components/day5/Task8_RemainingChars";
import Task9_DisplayList from "./components/day5/Task9_DisplayList";
import Task10_EmptyListMessage from "./components/day5/Task10_EmptyListMessage";
import Task11_AddItem from "./components/day5/Task11_AddItem";
import Task12_ClearInputAfterAdd from "./components/day5/Task12_ClearInputAfterAdd";
import Task13_RemoveLastItem from "./components/day5/Task13_RemoveLastItem";
import Task14_RemoveSpecificItem from "./components/day5/Task14_RemoveSpecificItem";
import Task15_HighlightSelected from "./components/day5/Task15_HighlightSelected";
import Task16_ToggleSelection from "./components/day5/Task16_ToggleSelection";
import Task17_TotalListItems from "./components/day5/Task17_TotalListItems";
import Task18_MessageOnCount from "./components/day5/Task18_MessageOnCount";
import Task19_DisableAddButton from "./components/day5/Task19_DisableAddButton";
import Task20_SquareNumber from "./components/day5/Task20_SquareNumber";
import Task21_BasicTodo from "./components/day5/Task21_BasicTodo";
import Task22_CompleteTodo from "./components/day5/Task22_CompleteTodo";
import Task23_CompletedCount from "./components/day5/Task23_CompletedCount";
import Task24_FilterTodos from "./components/day5/Task24_FilterTodos";
import Task25_ReusableButton from "./components/day5/Task25_ReusableButton";
import Task26_ButtonWithText from "./components/day5/Task26_ButtonWithText";
import Task27_ButtonWithHandler from "./components/day5/Task27_ButtonWithHandler";
import Task28_ReusableCard from "./components/day5/Task28_ReusableCard";
import Task29_CardWithData from "./components/day5/Task29_CardWithData";
import Task30_RenderMultipleCards from "./components/day5/Task30_RenderMultipleCards";
import Task31_ShowHideModal from "./components/day5/Task31_ShowHideModal";
import Task32_CloseModal from "./components/day5/Task32_CloseModal";
import Task33_DropdownFilter from "./components/day5/Task33_DropdownFilter";
import Task34_ShowSelectedValue from "./components/day5/Task34_ShowSelectedValue";
import Task35_LoadingText from "./components/day5/Task35_LoadingText";
import Task36_ChangeDocumentTitle from "./components/day5/Task36_ChangeDocumentTitle";
import Task37_ConsoleLogOnLoad from "./components/day5/Task37_ConsoleLogOnLoad";
import Task38_ConsoleLogOnStateChange from "./components/day5/Task38_ConsoleLogOnStateChange";
import Task39_ToggleComponents from "./components/day5/Task39_ToggleComponents";
import Task40_ImageGallery from "./components/day5/Task40_ImageGallery";
import Task41_ImagePreview from "./components/day5/Task41_ImagePreview";
import Task42_TabSwitcher from "./components/day5/Task42_TabSwitcher";
import Task43_HighlightActiveTab from "./components/day5/Task43_HighlightActiveTab";
import Task44_CheckboxList from "./components/day5/Task44_CheckboxList";
import Task45_SelectedCount from "./components/day5/Task45_SelectedCount";
import Task46_ShowSubmitButton from "./components/day5/Task46_ShowSubmitButton";
import Task47_StoreLocalStorage from "./components/day5/Task47_StoreLocalStorage";
import Task48_RetrieveLocalStorage from "./components/day5/Task48_RetrieveLocalStorage";
import Task49_ClearLocalStorage from "./components/day5/Task49_ClearLocalStorage";
import Task50_InputListFilter from "./components/day5/Task50_InputListFilter";

function App() {
  const [activeTask, setActiveTask] = useState(null);

  const tasks = [
    Task1_Counter,
    Task2_DisableDecrement,
    Task3_CountLimit,
    Task4_ToggleTextColor,
    Task5_Greeting,
    Task6_InputLength,
    Task7_LimitInput,
    Task8_RemainingChars,
    Task9_DisplayList,
    Task10_EmptyListMessage,
    Task11_AddItem,
    Task12_ClearInputAfterAdd,
    Task13_RemoveLastItem,
    Task14_RemoveSpecificItem,
    Task15_HighlightSelected,
    Task16_ToggleSelection,
    Task17_TotalListItems,
    Task18_MessageOnCount,
    Task19_DisableAddButton,
    Task20_SquareNumber,
    Task21_BasicTodo,
    Task22_CompleteTodo,
    Task23_CompletedCount,
    Task24_FilterTodos,
    Task25_ReusableButton,
    Task26_ButtonWithText,
    Task27_ButtonWithHandler,
    Task28_ReusableCard,
    Task29_CardWithData,
    Task30_RenderMultipleCards,
    Task31_ShowHideModal,
    Task32_CloseModal,
    Task33_DropdownFilter,
    Task34_ShowSelectedValue,
    Task35_LoadingText,
    Task36_ChangeDocumentTitle,
    Task37_ConsoleLogOnLoad,
    Task38_ConsoleLogOnStateChange,
    Task39_ToggleComponents,
    Task40_ImageGallery,
    Task41_ImagePreview,
    Task42_TabSwitcher,
    Task43_HighlightActiveTab,
    Task44_CheckboxList,
    Task45_SelectedCount,
    Task46_ShowSubmitButton,
    Task47_StoreLocalStorage,
    Task48_RetrieveLocalStorage,
    Task49_ClearLocalStorage,
    Task50_InputListFilter
  ];

  const ActiveComponent = activeTask !== null ? tasks[activeTask] : null;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Day 5 – React 50 Tasks</h1>

      <div style={{ marginBottom: "20px" }}>
        {tasks.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveTask(index)}
            style={{
              margin: "5px",
              padding: "8px 12px",
              cursor: "pointer"
            }}
          >
            Task {index + 1}
          </button>
        ))}
      </div>

      <hr />

      <div style={{ marginTop: "20px" }}>
        {ActiveComponent && <ActiveComponent />}
      </div>
    </div>
  );
}

export default App;





// import React from "react";

// // Day 4 Tasks
// import Task1_HelloReact from "./components/day4/Task1_HelloReact";
// import Task2_Message from "./components/day4/Task2_Message";
// import Task3_Name from "./components/day4/Task3_Name";
// import Task4_Date from "./components/day4/Task4_Date";
// import Task5_ButtonText from "./components/day4/Task5_ButtonText";
// import Task6_ChangeText from "./components/day4/Task6_ChangeText";
// import Task7_ShowHide from "./components/day4/Task7_ShowHide";
// import Task8_DisplayNumber from "./components/day4/Task8_DisplayNumber";
// import Task9_IncreaseNumber from "./components/day4/Task9_IncreaseNumber";
// import Task10_DecreaseNumber from "./components/day4/Task10_DecreaseNumber";
// import Task11_ResetNumber from "./components/day4/Task11_ResetNumber";
// import Task12_InputField from "./components/day4/Task12_InputField";
// import Task13_ShowInput from "./components/day4/Task13_ShowInput";
// import Task14_ClearInput from "./components/day4/Task14_ClearInput";
// import Task15_Uppercase from "./components/day4/Task15_Uppercase";
// import Task16_Lowercase from "./components/day4/Task16_Lowercase";
// import Task17_FruitsArray from "./components/day4/Task17_FruitsArray";
// import Task18_MapList from "./components/day4/Task18_MapList";
// import Task19_ListWithIndex from "./components/day4/Task19_ListWithIndex";
// import Task20_ConditionalMessage from "./components/day4/Task20_ConditionalMessage";
// import Task21_ChangeBg from "./components/day4/Task21_ChangeBg";
// import Task22_DisableButton from "./components/day4/Task22_DisableButton";
// import Task23_EnableButton from "./components/day4/Task23_EnableButton";
// import Task24_DisplayImage from "./components/day4/Task24_DisplayImage";
// import Task25_ShowHideImage from "./components/day4/Task25_ShowHideImage";
// import Task26_LoginForm from "./components/day4/Task26_LoginForm";
// import Task27_DisplayUsername from "./components/day4/Task27_DisplayUsername";
// import Task28_TwoComponents from "./components/day4/Task28_TwoComponents";
// import Task29_PassProp from "./components/day4/Task29_PassProp";
// import Task30_DisplayProp from "./components/day4/Task30_DisplayProp";
// import Task31_TextColor from "./components/day4/Task31_TextColor";
// import Task32_ApplyCSSClass from "./components/day4/Task32_ApplyCSSClass";
// import Task33_CounterSingleButton from "./components/day4/Task33_CounterSingleButton";
// import Task34_EvenOdd from "./components/day4/Task34_EvenOdd";
// import Task35_ToggleText from "./components/day4/Task35_ToggleText";
// import Task36_CheckboxStatus from "./components/day4/Task36_CheckboxStatus";
// import Task37_MessageOnCheck from "./components/day4/Task37_MessageOnCheck";
// import Task38_DropdownDisplay from "./components/day4/Task38_DropdownDisplay";
// import Task39_ChangeHeading from "./components/day4/Task39_ChangeHeading";
// import Task40_TernaryMessages from "./components/day4/Task40_TernaryMessages";
// import Task41_Greeting from "./components/day4/Task41_Greeting";
// import Task42_ConditionalRender from "./components/day4/Task42_ConditionalRender";
// import Task43_MultipleButtons from "./components/day4/Task43_MultipleButtons";
// import Task44_ClickMultipleButtons from "./components/day4/Task44_ClickMultipleButtons";
// import Task45_TotalClicks from "./components/day4/Task45_TotalClicks";
// import Task46_Footer from "./components/day4/Task46_Footer";
// import Task47_Header from "./components/day4/Task47_Header";
// import Task48_ReuseComponent from "./components/day4/Task48_ReuseComponent";
// import Task49_CardLayout from "./components/day4/Task49_CardLayout";
// import Task50_InputButtonOutput from "./components/day4/Task50_InputButtonOutput";

// function App() {
//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>React Day 4 – All Tasks</h1>

//       <Task1_HelloReact />
//       <Task2_Message />
//       <Task3_Name />
//       <Task4_Date />
//       <Task5_ButtonText />
//       <Task6_ChangeText />
//       <Task7_ShowHide />
//       <Task8_DisplayNumber />
//       <Task9_IncreaseNumber />
//       <Task10_DecreaseNumber />
//       <Task11_ResetNumber />
//       <Task12_InputField />
//       <Task13_ShowInput />
//       <Task14_ClearInput />
//       <Task15_Uppercase />
//       <Task16_Lowercase />
//       <Task17_FruitsArray />
//       <Task18_MapList />
//       <Task19_ListWithIndex />
//       <Task20_ConditionalMessage />
//       <Task21_ChangeBg />
//       <Task22_DisableButton />
//       <Task23_EnableButton />
//       <Task24_DisplayImage />
//       <Task25_ShowHideImage />
//       <Task26_LoginForm />
//       <Task27_DisplayUsername />
//       <Task28_TwoComponents />
//       <Task29_PassProp />
//       <Task30_DisplayProp />
//       <Task31_TextColor />
//       <Task32_ApplyCSSClass />
//       <Task33_CounterSingleButton />
//       <Task34_EvenOdd />
//       <Task35_ToggleText />
//       <Task36_CheckboxStatus />
//       <Task37_MessageOnCheck />
//       <Task38_DropdownDisplay />
//       <Task39_ChangeHeading />
//       <Task40_TernaryMessages />
//       <Task41_Greeting />
//       <Task42_ConditionalRender />
//       <Task43_MultipleButtons />
//       <Task44_ClickMultipleButtons />
//       <Task45_TotalClicks />
//       <Task46_Footer />
//       <Task47_Header />
//       <Task48_ReuseComponent />
//       <Task49_CardLayout />
//       <Task50_InputButtonOutput />
//     </div>
//   );
// }

// export default App;







// // // import { useState } from "react";

// // // /* -------- Day2: Tasks 1–50 -------- */
// // // import Welcome from "./components/day2/Welcome";
// // // import ProfileCard from "./components/day2/ProfileCard";
// // // import Counter from "./components/day2/Counter";
// // // import TodayDate from "./components/day2/TodayDate";
// // // import ToggleButton from "./components/day2/ToggleButton";

// // // import InputDisplay from "./components/day2/InputDisplay";
// // // import ColorSwitcher from "./components/day2/ColorSwitch";
// // // import FruitList from "./components/day2/FruitList";
// // // import BooleanText from "./components/day2/BooleanText";
// // // import ClickCounter from "./components/day2/ClickCounter";

// // // import ReusableButton from "./components/day2/ReusableButton";
// // // import CheckboxWarning from "./components/day2/CheckboxWarning";
// // // import AgeUpdater from "./components/day2/AgeUpdater";
// // // import LikeButton from "./components/day2/LikeButton";
// // // import Header from "./components/day2/Header";
// // // import Footer from "./components/day2/Footer";

// // // import ImageToggle from "./components/day2/ImageToggle";
// // // import Greeting from "./components/day2/Greeting";
// // // import StudentList from "./components/day2/StudentList";
// // // import Loader from "./components/day2/Loader";
// // // import Calculator from "./components/day2/Calculator";

// // // import TodoList from "./components/day2/TodoList";
// // // import FormDisplay from "./components/day2/FormDisplay";
// // // import PasswordToggle from "./components/day2/PasswordToggle";
// // // import ProductSearch from "./components/day2/ProductSearch";
// // // import CharCounter from "./components/day2/CharCounter";
// // // import LoginForm from "./components/day2/LoginForm";
// // // import ThemeToggle from "./components/day2/ThemeToggle";
// // // import DynamicDropdown from "./components/day2/DynamicDropdown";
// // // import CompletedList from "./components/day2/CompletedList";
// // // import TabSwitch from "./components/day2/TabSwitch";

// // // import ModalPopup from "./components/day2/ModalPopup";
// // // import StarRating from "./components/day2/StarRating";
// // // import ResetForm from "./components/day2/ResetForm";
// // // import Card from "./components/day2/Card";
// // // import ImageGallery from "./components/day2/ImageGallery";
// // // import RenderCounter from "./components/day2/RenderCounter";
// // // import Notification from "./components/day2/Notification";
// // // import DisabledForm from "./components/day2/DisabledForm";
// // // import FAQAccordion from "./components/day2/FAQAAccordion";
// // // import DropdownMenu from "./components/day2/DropdownMenu";

// // // import NotesApp from "./components/day2/NotesApp";
// // // import ShoppingCart from "./components/day2/ShoppingCart";
// // // import BMICalculator from "./components/day2/BMICalculator";
// // // import WeatherUI from "./components/day2/WeatherUI";
// // // import TimerApp from "./components/day2/TimerApp";
// // // import FormWizard from "./components/day2/FormWizard";
// // // import FeedbackForm from "./components/day2/FeedbackForm";
// // // import Dashboard from "./components/day2/Dashboard";
// // // import QuizApp from "./components/day2/QuizApp";
// // // import ReusableLayout from "./components/day2/ReusableLayout";

// // // function App() {
// // //   const [view, setView] = useState("task1");

// // //   // Full task list 1–50
// // //   const tasks = [
// // //     { id: "task1", name: "Welcome" },
// // //     { id: "task2", name: "Profile Card" },
// // //     { id: "task3", name: "Counter" },
// // //     { id: "task4", name: "Today's Date" },
// // //     { id: "task5", name: "Toggle Button" },
// // //     { id: "task6", name: "Input Display" },
// // //     { id: "task7", name: "Color Switcher" },
// // //     { id: "task8", name: "Fruit List" },
// // //     { id: "task9", name: "Boolean Text" },
// // //     { id: "task10", name: "Click Counter" },
// // //     { id: "task11", name: "Reusable Button" },
// // //     { id: "task12", name: "Checkbox Warning" },
// // //     { id: "task13", name: "Age Updater" },
// // //     { id: "task14", name: "Like Button" },
// // //     { id: "task15", name: "Header/Footer" },
// // //     { id: "task16", name: "Image Toggle" },
// // //     { id: "task17", name: "Greeting" },
// // //     { id: "task18", name: "Student List" },
// // //     { id: "task19", name: "Loader" },
// // //     { id: "task20", name: "Calculator" },
// // //     { id: "task21", name: "Todo List" },
// // //     { id: "task22", name: "Form Display" },
// // //     { id: "task23", name: "Password Toggle" },
// // //     { id: "task24", name: "Product Search" },
// // //     { id: "task25", name: "Char Counter" },
// // //     { id: "task26", name: "Login Form" },
// // //     { id: "task27", name: "Theme Toggle" },
// // //     { id: "task28", name: "Dynamic Dropdown" },
// // //     { id: "task29", name: "Completed List" },
// // //     { id: "task30", name: "Tab Switch" },
// // //     { id: "task31", name: "Modal Popup" },
// // //     { id: "task32", name: "Star Rating" },
// // //     { id: "task33", name: "Reset Form" },
// // //     { id: "task34", name: "Card Component" },
// // //     { id: "task35", name: "Image Gallery" },
// // //     { id: "task36", name: "Render Counter" },
// // //     { id: "task37", name: "Notification Alert" },
// // //     { id: "task38", name: "Disabled Form" },
// // //     { id: "task39", name: "FAQ Accordion" },
// // //     { id: "task40", name: "Dropdown Menu" },
// // //     { id: "task41", name: "Notes App" },
// // //     { id: "task42", name: "Shopping Cart" },
// // //     { id: "task43", name: "BMI Calculator" },
// // //     { id: "task44", name: "Weather UI" },
// // //     { id: "task45", name: "Timer App" },
// // //     { id: "task46", name: "Form Wizard" },
// // //     { id: "task47", name: "Feedback Form" },
// // //     { id: "task48", name: "Dashboard" },
// // //     { id: "task49", name: "Quiz App" },
// // //     { id: "task50", name: "Reusable Layout" },
// // //   ];

// // //   return (
// // //     <div style={{ padding: "20px", fontFamily: "Arial" }}>
// // //       <Header />
// // //       <h1>React Tasks (1–50)</h1>

// // //       <div style={{ display: "flex", gap: "30px" }}>
// // //         {/* Vertical buttons */}
// // //         <div
// // //           style={{
// // //             display: "flex",
// // //             flexDirection: "column",
// // //             gap: "5px",
// // //             width: "220px",
// // //             maxHeight: "80vh",
// // //             overflowY: "auto",
// // //           }}
// // //         >
// // //           {tasks.map((task) => (
// // //             <button
// // //               key={task.id}
// // //               onClick={() => setView(task.id)}
// // //               style={{
// // //                 padding: "5px",
// // //                 textAlign: "left",
// // //                 cursor: "pointer",
// // //                 background: view === task.id ? "#333" : "#f0f0f0",
// // //                 color: view === task.id ? "#fff" : "#333",
// // //                 border: "none",
// // //                 borderRadius: "3px",
// // //               }}
// // //             >
// // //               {task.id.replace("task", "")}. {task.name}
// // //             </button>
// // //           ))}
// // //         </div>

// // //         {/* Task display */}
// // //         <div style={{ flex: 1 }}>
// // //           {view === "task1" && <Welcome />}
// // //           {view === "task2" && <ProfileCard />}
// // //           {view === "task3" && <Counter />}
// // //           {view === "task4" && <TodayDate />}
// // //           {view === "task5" && <ToggleButton />}
// // //           {view === "task6" && <InputDisplay />}
// // //           {view === "task7" && <ColorSwitcher />}
// // //           {view === "task8" && <FruitList />}
// // //           {view === "task9" && <BooleanText />}
// // //           {view === "task10" && <ClickCounter />}
// // //           {view === "task11" && (
// // //             <>
// // //               <h2>Task 11: Reusable Button</h2>
// // //               <ReusableButton text="Button 1" onClick={() => alert("Button 1")} />
// // //               <ReusableButton text="Button 2" onClick={() => alert("Button 2")} />
// // //               <ReusableButton text="Button 3" onClick={() => alert("Button 3")} />
// // //             </>
// // //           )}
// // //           {view === "task12" && <CheckboxWarning />}
// // //           {view === "task13" && <AgeUpdater />}
// // //           {view === "task14" && <LikeButton />}
// // //           {view === "task15" && <p>Header & Footer are reused in App.jsx</p>}
// // //           {view === "task16" && <ImageToggle />}
// // //           {view === "task17" && <Greeting />}
// // //           {view === "task18" && <StudentList />}
// // //           {view === "task19" && <Loader />}
// // //           {view === "task20" && <Calculator />}
// // //           {view === "task21" && <TodoList />}
// // //           {view === "task22" && <FormDisplay />}
// // //           {view === "task23" && <PasswordToggle />}
// // //           {view === "task24" && <ProductSearch />}
// // //           {view === "task25" && <CharCounter />}
// // //           {view === "task26" && <LoginForm />}
// // //           {view === "task27" && <ThemeToggle />}
// // //           {view === "task28" && <DynamicDropdown />}
// // //           {view === "task29" && <CompletedList />}
// // //           {view === "task30" && <TabSwitch />}
// // //           {view === "task31" && <ModalPopup />}
// // //           {view === "task32" && <StarRating />}
// // //           {view === "task33" && <ResetForm />}
// // //           {view === "task34" && <Card title="Card Title" description="This is a reusable card component." />}
// // //           {view === "task35" && <ImageGallery />}
// // //           {view === "task36" && <RenderCounter />}
// // //           {view === "task37" && <Notification />}
// // //           {view === "task38" && <DisabledForm />}
// // //           {view === "task39" && <FAQAccordion />}
// // //           {view === "task40" && <DropdownMenu />}
// // //           {view === "task41" && <NotesApp />}
// // //           {view === "task42" && <ShoppingCart />}
// // //           {view === "task43" && <BMICalculator />}
// // //           {view === "task44" && <WeatherUI />}
// // //           {view === "task45" && <TimerApp />}
// // //           {view === "task46" && <FormWizard />}
// // //           {view === "task47" && <FeedbackForm />}
// // //           {view === "task48" && <Dashboard />}
// // //           {view === "task49" && <QuizApp />}
// // //           {view === "task50" && (
// // //             <ReusableLayout sidebarItems={["Home", "Profile", "Settings"]}>
// // //               <p>This is the main content inside Reusable Layout.</p>
// // //             </ReusableLayout>



// // //           )}
// // //         </div>
// // //       </div>

// // //       <Footer />
// // //     </div>
// // //   );
// // // }

// // // export default App;



// // import { useState } from "react";
// // /* -------- Day3 Tasks 1–10 -------- */
// // import Task1_TodoApp from "./components/day3/Task1_TodoApp";
// // import Task2_Login from "./components/day3/Task2_Login";
// // import Task3_ProductList from "./components/day3/Task3_ProductList";
// // import Task4_Counter from "./components/day3/Task4_Counter";
// // import Task5_ThemeSwitcher from "./components/day3/Task5_ThemeSwitcher";
// // import Task6_Modal from "./components/day3/Task6_Modal";
// // import Task7_Pagination from "./components/day3/Task7_Pagination";
// // import Task8_FormValidation from "./components/day3/Task8_FormValidation";
// // import Task9_Tabs from "./components/day3/Task9_Tabs";
// // import Task10_StarRating from "./components/day3/Task10_StarRating";
// // /* -------- Day3 Tasks 11–50 -------- */
// // import Task11_ShoppingCart from "./components/day3/Task11_ShoppingCart";
// // import Task12_PasswordStrength from "./components/day3/Task12_PasswordStrength";
// // import Task13_Timer from "./components/day3/Task13_Timer";
// // import Task14_AccordionFAQ from "./components/day3/Task14_AccordionFAQ";
// // import Task15_DynamicDropdown from "./components/day3/Task15_DynamicDropdown";
// // import Task16_ReusableInput from "./components/day3/Task16_ReusableInput";
// // import Task17_Notification from "./components/day3/Task17_AlertSystem";
// // import Task18_ControlledForm from "./components/day3/Task18_ControlledForm";
// // import Task19_SearchBar from "./components/day3/Task19_SearchBar";
// // import Task20_SidebarLayout from "./components/day3/Task20_SidebarLayout";
// // import Task21_DashboardCards from "./components/day3/Task21_DashboardCards";
// // import Task22_CharCounter from "./components/day3/Task22_CharCounter";
// // import Task23_FileUpload from "./components/day3/Task23_FileUpload";
// // import Task24_CheckboxList from "./components/day3/Task24_CheckboxList";
// // import Task25_Stepper from "./components/day3/Task25_Stepper";
// // import Task26_CurrencyConverter from "./components/day3/Task26_CurrencyConverter";
// // import Task27_ToggleSwitch from "./components/day3/Task27_ToggleSwitch";
// // import Task28_ListSorting from "./components/day3/Task28_ListSorting";
// // import Task29_QuizApp from "./components/day3/Task29_QuizApp";
// // import Task30_ReusableButton from "./components/day3/Task30_ReusableButton";
// // import Task31_SearchFilter from "./components/day3/Task31_SearchFilter";
// // import Task32_DataTable from "./components/day3/Task32_DataTable";
// // import Task33_CountdownTimer from "./components/day3/Task33_CountdownTimer";
// // import Task34_FormReset from "./components/day3/Task34_FormReset";
// // import Task35_LikeDislike from "./components/day3/Task35_LikeDislike";
// // import Task36_LoadingSpinner from "./components/day3/Task36_LoadingSpinner";
// // import Task37_Tooltip from "./components/day3/Task37_Tooltip";
// // import Task38_Breadcrumb from "./components/day3/Task38_Breadcrumb";
// // import Task39_ImageSlider from "./components/day3/Task39_ImageSlider";
// // import Task40_ResponsiveNavbar from "./components/day3/Task40_ResponsiveNavbar";
// // import Task41_NotesApp from "./components/day3/Task41_NotesApp";
// // import Task42_AuthUI from "./components/day3/Task42_AuthUI";
// // import Task43_TogglePassword from "./components/day3/Task43_TogglePassword";
// // import Task44_ProductCard from "./components/day3/Task44_ProductCard";
// // import Task45_SearchHistory from "./components/day3/Task45_SearchHistory";
// // import Task46_ConfirmModal from "./components/day3/Task46_ConfirmModal";
// // import Task47_TextFormatter from "./components/day3/Task47_TextFormatter";
// // import Task48_ColorPicker from "./components/day3/Task48_ColorPicker";
// // import Task49_ExpenseTracker from "./components/day3/Task49_ExpenseTracker";
// // import Task50_FormListFilter from "./components/day3/Task50_FormListFilter";
// // import Task17_AlertSystem from "./components/day3/Task17_AlertSystem";
// // function App() {
// //   const [view, setView] = useState("task1");
// //   const tasks = Array.from({ length: 50 }, (_, i) => ({
// //     id: `task${i + 1}`,
// //     name: `Task ${i + 1}`
// //   }));
// //   const getComponent = (id) => {
// //     switch(id) {
// //       case "task1": return <Task1_TodoApp />;
// //       case "task2": return <Task2_Login />;
// //       case "task3": return <Task3_ProductList />;
// //       case "task4": return <Task4_Counter />;
// //       case "task5": return <Task5_ThemeSwitcher />;
// //       case "task6": return <Task6_Modal />;
// //       case "task7": return <Task7_Pagination />;
// //       case "task8": return <Task8_FormValidation />;
// //       case "task9": return <Task9_Tabs />;
// //       case "task10": return <Task10_StarRating />;
// //       case "task11": return <Task11_ShoppingCart />;
// //       case "task12": return <Task12_PasswordStrength />;
// //       case "task13": return <Task13_Timer />;
// //       case "task14": return <Task14_AccordionFAQ />;
// //       case "task15": return <Task15_DynamicDropdown />;
// //       case "task16": return <Task16_ReusableInput />;
// //       case "task17": return <Task17_AlertSystem/>;
// //       case "task18": return <Task18_ControlledForm />;
// //       case "task19": return <Task19_SearchBar />;
// //       case "task20": return <Task20_SidebarLayout />;
// //       case "task21": return <Task21_DashboardCards />;
// //       case "task22": return <Task22_CharCounter />;
// //       case "task23": return <Task23_FileUpload />;
// //       case "task24": return <Task24_CheckboxList />;
// //       case "task25": return <Task25_Stepper />;
// //       case "task26": return <Task26_CurrencyConverter />;
// //       case "task27": return <Task27_ToggleSwitch />;
// //       case "task28": return <Task28_ListSorting />;
// //       case "task29": return <Task29_QuizApp />;
// //       case "task30": return <Task30_ReusableButton />;
// //       case "task31": return <Task31_SearchFilter />;
// //       case "task32": return <Task32_DataTable />;
// //       case "task33": return <Task33_CountdownTimer />;
// //       case "task34": return <Task34_FormReset />;
// //       case "task35": return <Task35_LikeDislike />;
// //       case "task36": return <Task36_LoadingSpinner />;
// //       case "task37": return <Task37_Tooltip />;
// //       case "task38": return <Task38_Breadcrumb />;
// //       case "task39": return <Task39_ImageSlider />;
// //       case "task40": return <Task40_ResponsiveNavbar />;
// //       case "task41": return <Task41_NotesApp />;
// //       case "task42": return <Task42_AuthUI />;
// //       case "task43": return <Task43_TogglePassword />;
// //       case "task44": return <Task44_ProductCard />;
// //       case "task45": return <Task45_SearchHistory />;
// //       case "task46": return <Task46_ConfirmModal />;
// //       case "task47": return <Task47_TextFormatter />;
// //       case "task48": return <Task48_ColorPicker />;
// //       case "task49": return <Task49_ExpenseTracker />;
// //       case "task50": return <Task50_FormListFilter />;
// //       default: return <p>Select a task</p>;
// //     }
// //   }
// //   return (
// //     <div style={{ display: "flex", height: "100vh", fontFamily: "Arial, sans-serif" }}>
// //       {/* Sidebar Buttons */}
// //       <div style={{
// //         width: "220px", 
// //         overflowY: "auto", 
// //         background: "#f4f4f4", 
// //         padding: "10px", 
// //         borderRight: "1px solid #ddd"
// //       }}>
// //         <h3 style={{ marginTop: 0, textAlign: "center" }}>Day3 Tasks</h3>
// //         {tasks.map(task => (
// //           <button 
// //             key={task.id} 
// //             onClick={() => setView(task.id)}
// //             style={{
// //               display: "block",
// //               width: "100%",
// //               textAlign: "left",
// //               padding: "8px 10px",
// //               marginBottom: "4px",
// //               background: view === task.id ? "#007bff" : "#fff",
// //               color: view === task.id ? "#fff" : "#000",
// //               border: "1px solid #ccc",
// //               borderRadius: "4px",
// //               cursor: "pointer"
// //             }}
// //           >
// //             {task.id.replace("task","")}. {task.name}
// //           </button>
// //         ))}
// //       </div>
// //       {/* Task Display */}
// //       <div style={{ flex: 1, padding: "20px", overflowY: "auto", background: "#fafafa" }}>
// //         {getComponent(view)}
// //       </div>
// //     </div>
// //   );
// // }
// // export default App;

