import React from "react";

import { Col, Card, Badge } from "react-bootstrap";
import { numberWithCommas } from "../util/Utils";

const Menus = ({ menu, masukKeranjang }) => {
  return (
    <Col key={menu.id} className="mb-4">
      <Card
        className="shadow"
        onClick={menu.is_ready ? () => masukKeranjang(menu) : undefined}
        style={{
          width: "18rem",
          cursor: menu.is_ready ? "pointer" : "not-allowed",
          opacity: menu.is_ready ? 1 : 0.5,
        }}
      >
        <Card.Img variant="top" src={"/assets/images/" + menu.category.nama.toLowerCase() + "/" + menu.gambar} />
        <Card.Body>
          <Card.Title>
            {menu.nama} <strong>({menu.kode})</strong>
          </Card.Title>
          <Card.Text>Rp. {numberWithCommas(menu.harga)}</Card.Text>
          <h1>
            {/* Badge "Habis" jika is_ready false */}
            {!menu.is_ready && (
              <Badge bg="danger" className="position-absolute top10 start-50 translate-middle" style={{ fontSize: "12px", padding: "5px 5px" }}>
                Habis
              </Badge>
            )}
          </h1>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default Menus;
