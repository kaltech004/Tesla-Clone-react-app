import React, { useRef } from "react";
import styled from "styled-components";
import { motion, useInView } from "framer-motion";

function Section({
  title,
  description,
  backgroundImg,
  leftBtnText,
  rightBtnText,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <Wrap bgImage={backgroundImg} ref={ref}>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.05, ease: "easeIn" }}
      >
        <ItemText>
          <h1>{title}</h1>
          <p>{description}</p>
        </ItemText>
      </motion.div>

      <ButtonGroup>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.15, ease: "easeIn" }}
        >
          <Buttons>
            <LeftButton>{leftBtnText}</LeftButton>
            {rightBtnText && <RightButton>{rightBtnText}</RightButton>}
          </Buttons>
        </motion.div>

        <DownArrow src="/images/down-arrow.svg" />
      </ButtonGroup>
    </Wrap>
  );
}

export default Section;

const Wrap = styled.div`
  width: 100vw;
  height: 100vh;
  background-size: cover; // cover the entire container
  background-position: center; // place image in the center
  background-repeat: no-repeat; // do not repeat the image
  display: flex; // stack items horizontally
  flex-direction: column; // stack items vertically
  justify-content: space-between; // place items between each other
  align-items: center; // centers items vertically
  background-image: ${(props) => `url("/images/${props.bgImage}")`};
`;

const ItemText = styled.div`
  padding-top: 15vh;
  text-align: center;

  @media (max-width: 768px) {
    padding-top: 20vh;
  }
`;

const Buttons = styled.div`
  display: flex; // stack items horizontally
  margin-bottom: 30px;
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const LeftButton = styled.div`
  background-color: rgba(23, 26, 32, 0.8);
  height: 40px;
  width: 256px;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 100px;
  opacity: 0.85;
  text-transform: uppercase;
  font-size: 12px;
  cursor: pointer;
  margin: 8px;
`;

const RightButton = styled(LeftButton)`
  background: #ffffff;
  color: #000000;
  opacity: 0.65;
`;

const DownArrow = styled.img`
  height: 40px;
  animation: animateDown infinite 1.5s;
`;

const ButtonGroup = styled.div``;
