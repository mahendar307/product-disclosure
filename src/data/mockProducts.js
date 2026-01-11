const mockProducts = [
  {
    id: "prd-001",
    name: "Reusable Packaging Unit",
    category: "Packaging",
    producer: "GreenLoop Manufacturing",
    status: "Published",
    lastUpdated: "2024-06-18",
    disclosure: {
      declaredBy: "GreenLoop Manufacturing",
      declaredOn: "2024-06-15",
      evidenceCount: 3,
    },
    versions: [
      {
        version: "v1",
        date: "2024-05-01",
        status: "Submitted",
      },
      {
        version: "v2",
        date: "2024-06-15",
        status: "Published",
      },
    ],
  },
  {
    id: "prd-002",
    name: "Recycled Fiber Sheet",
    category: "Materials",
    producer: "EcoForm Industries",
    status: "Submitted",
    lastUpdated: "2024-06-10",
    disclosure: {
      declaredBy: "EcoForm Industries",
      declaredOn: "2024-06-08",
      evidenceCount: 1,
    },
    versions: [
      {
        version: "v1",
        date: "2024-06-08",
        status: "Submitted",
      },
    ],
  },
  {
    id: "prd-003",
    name: "Modular Storage Container",
    category: "Packaging",
    producer: "StructaPack Ltd.",
    status: "Draft",
    lastUpdated: "2024-06-02",
    disclosure: {
      declaredBy: "StructaPack Ltd.",
      declaredOn: "2024-06-02",
      evidenceCount: 0,
    },
    versions: [
      {
        version: "v1",
        date: "2024-06-02",
        status: "Draft",
      },
    ],
  },
];

export default mockProducts;
