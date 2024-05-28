import { styled } from '@mui/material/styles';
import { css, keyframes } from '@mui/system';
// import Canvas from '../components/Canvas';

const openMouth = keyframes`
  0% {
    top: 30%;
  }
  40% {
    top: 36%;
  }
  100% {
    top: 30%;
  }
`;

const root = styled('img')`
  position: absolute;
  top: 30%;
  left: 28%;
  height: auto;
  width: 55%;
  transform: rotate(${(props) => (props.rotation ? props.rotation : 0)}deg);
`;

export const Head = styled(root)`
`;

export const Nose = styled(root)`

`;

export const NoseContainer = styled('div')`
  position: absolute;
  top: 30%;
  left: 28%;
  height: auto;
  width: 55%;
  z-index: 99;
  transform: rotate(${(props) => (props.rotation ? props.rotation : 0)}deg);
`;

export const NoseImage = styled('img')`
  width: 100%;
  height: auto;
`;

export const ClickableNoseContainer = styled('div')`
  position: absolute;
  top: 30%;
  left: 28%;
  width: 55%;
  height: auto;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ClickableNose = styled('button')`
  position: absolute;
  width: 20%;
  height: 20%;
  border-radius: 55%;
  z-index: 99;
  cursor: pointer;
  border: none;
  background-color: rgb(255, 0, 0, 1);
`;

export const Eyes = styled(root)`
`;

export const Mouth = styled(root)`
  animation: ${(props) => (props.nosePress ? css`4s linear ${openMouth}` : 'none')};
`;

export const LeftEyebrow = styled(root)`
`;

export const RightEyebrow = styled(root)`
`;

export const SariaContainer = styled('div')`
  position: relative;
  width: 100%;
  height: 100%;
`;
