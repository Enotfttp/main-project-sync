import {
  ChartSvg,
  Layout,
  Legend,
  LegendItem,
  Swatch,
  Title,
  Total,
} from "./Donut.styled";
import { ISlice } from "../../lib/chart";
import { T } from "@admiral-ds/react-ui";
import { arc, pie, PieArcDatum } from "d3";
import { FC, useState } from "react";

const RADIUS = 116;
const SIZE = RADIUS * 2;

const sliceArc = arc<PieArcDatum<ISlice>>().innerRadius(0).outerRadius(RADIUS);
const activeArc = arc<PieArcDatum<ISlice>>()
  .innerRadius(0)
  .outerRadius(RADIUS + 6);
const labelArc = arc<PieArcDatum<ISlice>>()
  .innerRadius(RADIUS * 0.62)
  .outerRadius(RADIUS * 0.62);

interface IProps {
  title: string;
  slices: ISlice[];
}

export const Donut: FC<IProps> = ({ title, slices }) => {
  const [active, setActive] = useState<string>();
  const drawn = slices.filter((slice) => slice.value > 0);
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const shift = total ? ((drawn[0]?.value ?? 0) / total) * Math.PI : 0;
  const arcs = pie<ISlice>()
    .value((slice) => slice.value)
    .sort(null)
    .startAngle(-shift)
    .endAngle(Math.PI * 2 - shift)(drawn);

  return (
    <Layout>
      <Title font="Body/Body 2 Long">{title}</Title>
      <ChartSvg
        width={SIZE}
        height={SIZE}
        viewBox={`${-RADIUS} ${-RADIUS} ${SIZE} ${SIZE}`}
        role="img"
        aria-label={`${title}: ${total}`}
      >
        {arcs.map((datum) => {
          const hovered = active === datum.data.label;
          const [x, y] = labelArc.centroid(datum);

          return (
            <g
              key={datum.data.label}
              onMouseEnter={() => setActive(datum.data.label)}
              onMouseLeave={() => setActive(undefined)}
            >
              <path
                d={(hovered ? activeArc : sliceArc)(datum) ?? ""}
                fill={datum.data.color}
                opacity={active && !hovered ? 0.4 : 1}
              />
              {datum.endAngle - datum.startAngle > 0.35 && (
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {datum.data.value}
                </text>
              )}
            </g>
          );
        })}
      </ChartSvg>
      <Legend>
        {slices.map((slice) => (
          <LegendItem
            key={slice.label}
            $dimmed={!!active && active !== slice.label}
            onMouseEnter={() => setActive(slice.label)}
            onMouseLeave={() => setActive(undefined)}
          >
            <Swatch $color={slice.color} />
            <T font="Caption/Caption 1" color="Neutral/Neutral 50">
              {`${slice.label} (${slice.value})`}
            </T>
          </LegendItem>
        ))}
      </Legend>
      <Total font="Caption/Caption 1" color="Neutral/Neutral 50">
        Общее количество: {total}
      </Total>
    </Layout>
  );
};
