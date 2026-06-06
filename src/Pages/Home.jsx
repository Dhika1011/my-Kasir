import "../App.css";
import { Hasil, ListCategories, Menus } from "../Components";
import { Col, Container, Row } from "react-bootstrap";
import { Component } from "react";
import { API_URL } from "../util/constants";
import axios from "axios";
import Swal from "sweetalert2";

export default class Home extends Component {
  constructor(props) {
    super(props);

    this.state = {
      menus: [],
      categoriYangDipilih: "Makanan",
      keranjangs: [],
    };
  }

  componentDidMount() {
    axios
      .get(API_URL + "products?category.nama=" + this.state.categoriYangDipilih)
      .then((res) => {
        const menus = res.data;
        this.setState({ menus });
      })
      .catch((error) => {
        console.log("error ya", error);
      });
    axios
      .get(API_URL + "keranjangs")
      .then((res) => {
        const keranjangs = res.data;
        this.setState({ keranjangs });
      })
      .catch((error) => {
        console.log("error ya", error);
      });
  }

  componentDidUpdate(prevState) {
    if (this.state.keranjangs !== prevState.keranjangs) {
      axios
        .get(API_URL + "keranjangs")
        .then((res) => {
          const keranjangs = res.data;
          this.setState({ keranjangs });
        })
        .catch((error) => {
          console.log("error ya", error);
        });
    }
  }

  changeCategory = (value) => {
    this.setState({
      categoriYangDipilih: value,
      menus: [],
    });

    axios
      .get(API_URL + "products?category.nama=" + value)
      .then((res) => {
        const menus = res.data;
        this.setState({ menus });
      })
      .catch((error) => {
        console.log("error ya", error);
      });
  };

  masukKeranjang = async (value) => {
    try {
      // Cek apakah produk sudah ada di keranjang
      const response = await axios.get(API_URL + "keranjangs?product.id=" + encodeURIComponent(value.id));

      if (response.data.length === 0) {
        // Jika produk belum ada di keranjang, tambahkan sebagai item baru
        const keranjangBaru = {
          jumlah: 1,
          total_harga: value.harga,
          product: value,
        };

        await axios.post(API_URL + "keranjangs", keranjangBaru);

        Swal.fire({
          title: "Sukses Masuk Keranjang",
          text: keranjangBaru.product.nama,
          icon: "success",
          draggable: false,
          timer: 2000,
        });
      } else {
        // Jika produk sudah ada di keranjang, update jumlah dan total harga
        const keranjangLama = response.data[0];
        const keranjangUpdate = {
          jumlah: keranjangLama.jumlah + 1,
          total_harga: (keranjangLama.jumlah + 1) * value.harga,
          product: value,
        };

        await axios.put(API_URL + "keranjangs/" + keranjangLama.id, keranjangUpdate);

        Swal.fire({
          title: "Sukses Update Keranjang",
          text: keranjangUpdate.product.nama,
          icon: "success",
          draggable: false,
          timer: 2000,
        });
      }
    } catch (error) {
      console.error("Terjadi kesalahan", error);
      Swal.fire({
        title: "Error",
        text: "Gagal menambahkan ke keranjang!",
        icon: "error",
        draggable: false,
      });
    }
  };

  render() {
    const { menus, categoriYangDipilih, keranjangs } = this.state;

    return (
      <div className="mt-4">
        <Container fluid>
          <Row>
            <ListCategories changeCategory={this.changeCategory} categoriYangDipilih={categoriYangDipilih} />
            <Col>
              <h4 className="nama">
                <strong>Daftar Produk</strong>
              </h4>
              <hr />
              <Row className="overflow-auto menu">
                {menus &&
                  menus.map((menu) => (
                    <>
                      <Menus key={menu.id} menu={menu} masukKeranjang={this.masukKeranjang} />
                    </>
                  ))}
              </Row>
            </Col>
            <Hasil keranjang={keranjangs} {...this.props} />
          </Row>
        </Container>
      </div>
    );
  }
}
