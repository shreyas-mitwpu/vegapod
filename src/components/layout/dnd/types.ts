import { ReactNode } from "react";

interface CardType {
  id: string;
  content: ReactNode;
}

interface ColumnType {
  id: string;
  title: string;
  cards: CardType[];
}

interface ColumnsState {
  [key: string]: ColumnType;
}

interface CardProps {
  content: ReactNode;
  id: string;
}

interface ColumnProps {
  id: string;
  title: string;
  cards: CardType[];
}

interface BoardProps {
  components: ColumnsState;
}

export type { CardType, ColumnType, ColumnsState, CardProps, ColumnProps, BoardProps };