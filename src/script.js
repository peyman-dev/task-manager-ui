const priorities = [
  { value: 0, label: "معمولی", className: "priority code-0" },
  { value: 1, label: "مهم", className: "priority code-1" },
  { value: 2, label: "خیلی مهم", className: "priority code-2" },
  { value: 3, label: "فوری", className: "priority code-3" },
  { value: 4, label: "خیلی فوری", className: "priority code-4" },
];

const statuses = [
  {
    id: crypto.randomUUID(),
    value: "COMPLETED",
    title: "تکمیل شده",
  },
  {
    id: crypto.randomUUID(),
    value: "ON-GOING",
    title: "درحال انجام",
  },{
    id: crypto.randomUUID(),
    value: "PENDING",
    title: "در انتظار",
  },{
    id: crypto.randomUUID(),
    value: "PAUSED",
    title: "متوقف شده",
  },
  {
    id: crypto.randomUUID(),
    value: "DELETEd",
    title: "حذف شده",
  },
];

// ["completed", "on-going", "pending", "paused", "deleted"];
