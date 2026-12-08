import { Link, useNavigate } from "react-router-dom";
import { getCategoryName } from "../Data/category";

export default function GameCardTest({ prop, onDelete }) {
  const navigate = useNavigate();

  return (
    <>
      <div className="col-md-3" key={prop._id}>
        <div
          className="card h-100 shadow-sm hover-card"
          style={{ cursor: "pointer" }}
          onClick={() => navigate(`/gameDetail/${prop._id}`)}
        >
          <div className="card-body text-center">
            <div className="display-6">
              <img
                src={prop.image}
                className="d-block mx-auto"
                alt="Game Image"
                style={{ height: "250px", objectFit: "cover" }}
              />
            </div>
            <h5 className="card-title">{prop.name}</h5>
            <p className="card-text text-muted">
              <strong>Rs: {prop.price}</strong>
            </p>
            <p className="card-text text-muted">
              <strong>Category:</strong> {getCategoryName(prop.categoryId)}
            </p>

            {/* Action Buttons */}
            <div className="">
              <Link
                to={`/editGame/${prop._id}`}
                className="btn btn-success"
                onClick={(e) => e.stopPropagation()}
              >
                Edit
              </Link>
              &nbsp;
              <button
                className="btn btn-danger"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(prop._id);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
