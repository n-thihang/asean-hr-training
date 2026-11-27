// "use client";

// import { Select, Spin } from "antd";
// import { useEffect, useMemo, useRef, useState } from "react";
// import type { SelectProps } from "antd";
// import debounce from "lodash.debounce";

// const generateDummyData = () => {
//   return {
//     paid: parseFloat((Math.random() * 10000).toFixed(2)),
//     scheduled: parseFloat((Math.random() * 10000).toFixed(2)),
//     estimated: parseFloat((Math.random() * 10000).toFixed(2)),
//     lost: parseFloat((Math.random() * 10000).toFixed(2)),
//   };
// };

// export interface DebounceSelectProps<ValueType = any>
//   extends Omit<SelectProps<ValueType | ValueType[]>, "options" | "children"> {
//   fetchOptions: (search: string) => Promise<ValueType[]>;
//   debounceTimeout?: number;
// }

// function DebounceSelect<ValueType extends { key?: string; label: React.ReactNode; value: string | number } = any>({
//   fetchOptions,
//   debounceTimeout = 800,
//   ...props
// }: DebounceSelectProps<ValueType>) {
//   const [fetching, setFetching] = useState(false);
//   const [options, setOptions] = useState<ValueType[]>([]);
//   const fetchRef = useRef(0);

//   const debounceFetcher = useMemo(() => {
//     const loadOptions = (value: string) => {
//       fetchRef.current += 1;
//       const fetchId = fetchRef.current;
//       setOptions([]);
//       setFetching(true);

//       fetchOptions(value).then((newOptions) => {
//         if (fetchId !== fetchRef.current) {
//           return;
//         }

//         setOptions(newOptions);
//         setFetching(false);
//       });
//     };

//     return debounce(loadOptions, debounceTimeout);
//   }, [fetchOptions, debounceTimeout]);

//   return (
//     <Select
//       labelInValue
//       filterOption={false}
//       onSearch={debounceFetcher}
//       notFoundContent={fetching ? <Spin size='small' /> : null}
//       {...props}
//       options={options}
//     />
//   );
// }

// interface UserValue {
//   label: string;
//   value: string;
// }

// async function fetchUserList(username: string): Promise<UserValue[]> {
//   console.log("fetching user", username);

//   return fetch("https://randomuser.me/api/?results=5")
//     .then((response) => response.json())
//     .then((body) =>
//       body.results.map((user: { name: { first: string; last: string }; login: { username: string } }) => ({
//         label: `${user.name.first} ${user.name.last}`,
//         value: user.login.username,
//       })),
//     );
// }

// const SalesManager = () => {
//   const [value, setValue] = useState<UserValue[]>([]);
//   const [data, setData] = useState({
//     paid: "¥00.00",
//     scheduled: "¥00.00",
//     estimated: "¥00.00",
//     lost: "¥00.00",
//   });

//   useEffect(() => {
//     if (value.length > 0) {
//       const totals = value.reduce(
//         (acc) => {
//           const userData = generateDummyData();
//           acc.paid += Number(userData.paid);
//           acc.scheduled += Number(userData.scheduled);
//           acc.estimated += Number(userData.estimated);
//           acc.lost += Number(userData.lost);
//           return acc;
//         },
//         {
//           paid: 0,
//           scheduled: 0,
//           estimated: 0,
//           lost: 0,
//         },
//       );

//       setData({
//         paid: `¥${totals.paid.toFixed(2)}`,
//         scheduled: `¥${totals.scheduled.toFixed(2)}`,
//         estimated: `¥${totals.estimated.toFixed(2)}`,
//         lost: `¥${totals.lost.toFixed(2)}`,
//       });
//     } else {
//       setData({
//         paid: "¥00.00",
//         scheduled: "¥00.00",
//         estimated: "¥00.00",
//         lost: "¥00.00",
//       });
//     }
//   }, [value]);

//   return (
//     <div>
//       <div className='salesManagement-title'>Each Salesperson's Sales Management</div>
//       <div className='salesPerson-selector'>
//         <div>Salesperson</div>
//         <DebounceSelect
//           mode='multiple'
//           placeholder='Select users'
//           value={value}
//           fetchOptions={fetchUserList}
//           onChange={(newValue) => {
//             setValue(newValue as UserValue[]);
//           }}
//           style={{ width: "100%" }}
//         />
//       </div>
//       <div className='amount'>
//         <div>
//           <div>Order Amount (Paid)</div>
//           <div>{data.paid}</div>
//         </div>
//         <div>
//           <div>Scheduled Deposit Amount</div>
//           <div>{data.scheduled}</div>
//         </div>
//         <div>
//           <div>(Estimated) Pending Amount (provisional order)</div>
//           <div>{data.estimated}</div>
//         </div>
//         <div>
//           <div>Amount of lost orders</div>
//           <div>{data.lost}</div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SalesManager;
