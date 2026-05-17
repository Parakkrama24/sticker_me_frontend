type BrightButtonProps = {
  text: string;
  onClick: () => void;
  classname?: string;
};

const BrightButton = ({ text, onClick, classname }: BrightButtonProps) => {
  return (
    <button className={classname} onClick={onClick}>
      {text}
    </button>
  )
}

export default BrightButton