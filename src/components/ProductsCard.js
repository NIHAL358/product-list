function ProductsCard(props) {
  console.log("Product Title:", props);
  return (
    <>
    
      <div className=" col-lg-3  card card-2">
        <img
          alt=""
          className="border card-img-top p-3 mt-1 rounded  " style={{background:"rgba(9, 173, 255, 1)"}}
          height={350}
          width={200}
          src={props.image}
        />
        <div className="card-body" style={{ color: " #bfa14a" }}>
          <h5 className="card-title  fw-bolder" style={{ color: " #000000" }}>
            {props.head}
          </h5>
          <div style={{ textAlign: "start" }}>
            <b>Price:$ {props.price} </b>
          </div>
          <div style={{ textAlign: "start" }}>
            <b>Stock:{props.count} </b>
          </div>
          <div style={{ textAlign: "start" }}>
            <b>
              Rating: <b> {props.rate} </b>
            </b>
            <span className=" text-warning">
              <i className="bi bi-star-fill"></i>
            </span>
          </div>
          <div style={{ textAlign: "start" }}>
            <b>Catagory:{props.category}</b>
          </div>
          <div
            className="card-text mt-2"
            style={{ textAlign: "justify", color: " #6e6e6e" }}
          >
            <i>
              {props.description.length > 200
                ? props.description.substring(0, 100) + "..."
                : props.description}
            </i>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductsCard;