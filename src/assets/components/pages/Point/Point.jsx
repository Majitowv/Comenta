import { useSelector } from 'react-redux';

const Points = () => {
  const points = useSelector(state => state.points);
  return (
    <div>
      <h2>Points: {points}</h2>
    </div>
  );
};
export default Points;