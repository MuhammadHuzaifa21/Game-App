import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AddGames() {
  const navi = useNavigate();
  const [games, setGames] = useState({
    image: "",
    imageFile: null,
    name: "",
    price: "",
    categoryId: "",
    platform: "",
    developer: "",
    publisher: "",
    releaseDate: "",
    rating: "",
    reviewCount: "",
    description: "",
    isStock: true,
    stock: "",
  });
  const [categories, setCategories] = useState([]);

  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const fetchCateogries = async () => {
    try {
      const result = await axios.get(`${BASE_URL}/categories`);

      setCategories(result.data.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchCateogries();
  }, []);

  const handleChange = async (e) => {
    try {
      await setGames({ ...games, [e.target.name]: e.target.value });
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleImageChange = async (e) => {
    try {
      const file = await e.target.files?.[0];
      if (file) {
        setGames((prev) => ({ ...prev, imageFile: file }));
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(`${BASE_URL}/games`, games);

      navi("/allGames");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <>
      {/* Hero Banner */}
      <div
        className="position-relative"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "300px",
        }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
        ></div>
        <div className="container h-100 position-relative d-flex align-items-center justify-content-center">
          <h1 className="display-1 fw-bold text-white text-center">
            Add New Game
          </h1>
        </div>
      </div>

      {/* Add New Game Form */}
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-12 mx-auto">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <p className="text-center text-muted mb-4 fs-5">
                  Let's add some new games to the list.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="input-group mb-3">
                    <span className="input-group-text form-label-lg fw-semibold">
                      Image &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="file"
                      className="form-control form-control-lg"
                      name="image"
                      onChange={handleChange}
                    />
                    &nbsp; &nbsp;
                    <span className="input-group-text form-label-lg fw-semibold">
                      Name &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      name="name"
                      onChange={handleChange}
                    />
                    &nbsp; &nbsp;
                    <span className="input-group-text form-label-lg fw-semibold">
                      Price &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      name="price"
                      onChange={handleChange}
                    />
                    &nbsp; &nbsp;
                    <span
                      htmlFor="fieldSelect"
                      className="input-group-text form-label-lg fw-semibold"
                    >
                      Category &nbsp; <span className="text-danger">*</span>
                    </span>
                    {/* <input type="text" className="form-control form-control-lg" name='category' onChange={handleChange} /> */}
                    <select
                      className="form-control form-control-lg"
                      id="fieldSelect"
                      name="categoryId"
                      value={games.categoryId}
                      onChange={handleChange}
                    >
                      <option value="">Choose one…</option>
                      {categories.map((item) => (
                        <option key={item.categoryId} value={item.categoryId}>
                          {item.categoryName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="input-group mb-3">
                    <span className="input-group-text form-label-lg fw-semibold">
                      Platform &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      name="platform"
                      onChange={handleChange}
                    />
                    &nbsp; &nbsp;
                    <span className="input-group-text form-label-lg fw-semibold">
                      Developer &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      name="developer"
                      onChange={handleChange}
                    />
                    &nbsp; &nbsp;
                    <span className="input-group-text form-label-lg fw-semibold">
                      Publisher &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      name="publisher"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="input-group mb-3">
                    <span className="input-group-text form-label-lg fw-semibold">
                      ReleaseDate &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="date"
                      className="form-control form-control-lg"
                      name="releaseDate"
                      onChange={handleChange}
                    />
                    &nbsp; &nbsp;
                    <span className="input-group-text form-label-lg fw-semibold">
                      Rating &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="Number"
                      className="form-control form-control-lg"
                      name="rating"
                      onChange={handleChange}
                    />
                    &nbsp; &nbsp;
                    <span className="input-group-text form-label-lg fw-semibold">
                      ReviewCount &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      name="reviewCount"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="input-group mb-3">
                    <span className="input-group-text form-label-lg fw-semibold">
                      Description &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      name="description"
                      onChange={handleChange}
                    />
                    &nbsp; &nbsp;
                    <span className="input-group-text form-label-lg fw-semibold">
                      Stock &nbsp; <span className="text-danger">*</span>
                    </span>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      name="stock"
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 shadow"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddGames;
