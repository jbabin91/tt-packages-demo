import MuiButton, {
  type ButtonProps as MuiButtonProps,
} from '@mui/material/Button';
import MuiIconButton, {
  type IconButtonProps as MuiIconButtonProps,
} from '@mui/material/IconButton';

// Button
export type ButtonProps = MuiButtonProps;
export function Button(props: ButtonProps) {
  return <MuiButton {...props} />;
}

// Icon Button
export type IconButtonProps = MuiIconButtonProps;
export function IconButton(props: IconButtonProps) {
  return <MuiIconButton {...props} />;
}
