import React, { Component } from "react";
import { Row, Col, Button } from "react-bootstrap";
import { numberWithCommas } from "../util/Utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { API_URL } from "../util/constants";
import { useNavigate } from "react-router-dom";

// Wrap class component with useNavigate
function TotalBayarWithRouter(props) {
  let navigate = useNavigate();
  return <TotalBayar {...props} navigate={navigate} />;
}

class TotalBayar extends Component {
  submitTotalBayar = (totalBayar) => {
    const pesanan = {
      total_bayar: totalBayar,
      menus: this.props.keranjang,
    };

    axios.post(API_URL + "pesanans", pesanan).then((res) => {
      this.props.navigate("/Sukses"); // ✅ Works correctly
    });
  };

  render() {
    const totalBayar = (this.props.keranjang || []).reduce((result, item) => {
      return result + item.total_harga;
    }, 0);

    return (
      <>
        {/* Web */}
        <div className="fixed-bottom d-none d-md-block">
          <Row>
            <Col md={{ span: 3, offset: 9 }} className="px-3">
              <h4>
                Total Harga:
                <strong className="float-right mr-2"> Rp. {numberWithCommas(totalBayar)}</strong>
              </h4>
              <Button variant="primary" className="d-block w-100 mb-2 mt-4 mr-2" size="lg" onClick={() => this.submitTotalBayar(totalBayar)}>
                <FontAwesomeIcon icon={faShoppingCart} />
                <strong> Bayar</strong>
              </Button>
            </Col>
          </Row>
        </div>

        {/* Mobile */}
        <div className="d-sm-block d-md-none">
          <Row>
            <Col md={{ span: 3, offset: 9 }} className="px-3">
              <h4>
                Total Harga:
                <strong className="float-right mr-2"> Rp. {numberWithCommas(totalBayar)}</strong>
              </h4>
              <Button variant="primary" className="d-block w-100 mb-2 mt-4 mr-2" size="lg" onClick={() => this.submitTotalBayar(totalBayar)}>
                <FontAwesomeIcon icon={faShoppingCart} />
                <strong> Bayar</strong>
              </Button>
            </Col>
          </Row>
        </div>
      </>
    );
  }
}

export default TotalBayarWithRouter;
