import FilterLinesIcon from "../../icons/FilterLinesIcon";
import Button, { type ButtonProps } from "../custom-button/CustomButton";

export const FilterButton = ({
  children = "Filter",
  variant = "contained",
  startIcon = <FilterLinesIcon />,
  ...others
}: ButtonProps) => {
  return (
    <Button variant={variant} startIcon={startIcon} {...others}>
      {children}
    </Button>
  );
};

export default FilterButton;
