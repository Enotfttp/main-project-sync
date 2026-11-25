import { ReportTag } from "./List.styled";
import { SystemSmallArrowRightOutline } from "@admiral-ds/icons";
import { Tags } from "@admiral-ds/react-ui";
import { reportList } from "@pages/report-chart/lib/list.ts";
import { FC } from "react";
import { useNavigate } from "react-router-dom";

interface IProps {
  openModal(link: string): void;
}

export const List: FC<IProps> = ({ openModal }) => {
  const navigate = useNavigate();

  const handleClickTag = (id: string) => {
    const currentTag = reportList.find((elem) => elem.id === id);
    if (!currentTag) return;

    if (currentTag?.isNeedDate) {
      openModal(currentTag.link);
      return;
    }
    navigate(currentTag.link);
  };

  return (
    <Tags
      statusViaBackground
      kind="primary"
      dimension="m"
      width="100%"
      style={{ gap: "20px" }}
      onClick={(event) => handleClickTag(event.currentTarget.id)}
    >
      {reportList.map((elem) => (
        <ReportTag id={elem.id} statusIcon={<SystemSmallArrowRightOutline />}>
          {elem.label}
        </ReportTag>
      ))}
    </Tags>
  );
};
