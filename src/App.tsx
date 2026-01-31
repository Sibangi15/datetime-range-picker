// export default function App() {
//   return null;
// }

// import { CalendarGrid } from './components/DateTimeRangePicker/CalendarGrid';

// export default function App() {
//   return (
//     <CalendarGrid
//       year={2026}
//       month={1}
//       timeZone="Asia/Kolkata"
//       onSelectDate={(utc) => {
//         console.log('Selected UTC:', utc);
//       }}
//     />
//   );
// }

import { DateTimeRangePicker } from './components/DateTimeRangePicker/DateTimeRangePicker';

export default function App() {
  return <DateTimeRangePicker />;
}
