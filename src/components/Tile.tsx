import type { ReactNode } from "react";
import { Title } from "@mantine/core";
import classes from "./Tile.module.css";

type TileProps = { title: string; body?: string; className?: string; children?: ReactNode };

export function Tile({ title, body, className, children }: TileProps) {
  return (
    <div className={`${classes.tile} ${className ?? ""}`}>
      <Title order={3} className={classes.title}>
        {title}
      </Title>
      {body && <p className={classes.body}>{body}</p>}
      {children && <div className={classes.content}>{children}</div>}
    </div>
  );
}
