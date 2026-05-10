export interface Book {
  id: string;
  title: string;
  ageGroup: string;
  shortDescription: string;
  longDescription: string;
  coverImage: string;
  previewImages: string[];
  educationalBenefits: string[];
  amazonLink: string;
}

export const books: Book[] = [
  {
    id: "1",
    title: "My Smart World",
    ageGroup: "2-5 Years",
    shortDescription: "WE ARE BUILDING MINDS THAT MATTER",
    longDescription: "My Smart World is a colorful early-learning activity book created to make learning fun, interactive, and meaningful for young children. Filled with puzzles, mazes, matching games, tracing activities, patterns, counting exercises, emotional learning, and creative tasks, the book helps children build essential developmental skills while enjoying every page. Designed for preschool and primary learners, it encourages curiosity, confidence, creativity, and joyful learning.",
    coverImage: "/books/11.png",
    previewImages: ["/books/11.png", "/books/22.png"],
    educationalBenefits: [],
    amazonLink: "#"
  },
  {
    id: "2",
    title: "Detective Mind",
    ageGroup: "6-12 Years",
    shortDescription: "WE ARE BUILDING MINDS THAT MATTER",
    longDescription: "Detective Mind is an engaging logic and reasoning activity book designed to help children think like real detectives. Through exciting mystery cases, clue analysis, deduction puzzles, grid logic, and brain-training activities, children develop observation, critical thinking, problem-solving, and decision-making skills in a fun and interactive way. Perfect for curious young minds who love challenges, mysteries, and smart thinking adventures.",
    coverImage: "/books/1.png",
    previewImages: ["/books/1.png", "/books/2.png"],
    educationalBenefits: [],
    amazonLink: "#"
  }
];
