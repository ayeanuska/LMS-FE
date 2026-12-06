import React, { useEffect } from "react";
import { Row, Col, Card, Badge } from "react-bootstrap";
import { UserLayout } from "../../components/layouts/UserLayout";
import { useDispatch, useSelector } from "react-redux";
import { setMenu } from "../../features/users/userSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.userInfo);
  const { books } = useSelector((state) => state.bookInfo);
  const { borrows } = useSelector((state) => state.borrowInfo);

  const availableCount = books?.filter((b) => b.isAvailable).length || 0;
  useEffect(() => {
    dispatch(setMenu("Dashboard"));
  }, []);

  return (
    <UserLayout pageTitle="Dashboard">
      <Row className="mb-4">
        <Col>
          <Card className="bg-dark text-white p-3">
            <Card.Body>
              <h3>
                {" "}
                Welcome back, {user?.fName}
                {user?.lName}!
              </h3>
              <p className="mb-0 ">
                Role:{"success"}
                <Badge bg={user?.role === "admin" ? "danger" : " success"}>
                  {user?.role}
                </Badge>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/*Stat Cards*/}

      <Row className="mb-4 g-3">
        <Col md={4}>
          <Card className="text-center shadow-sm border-0">
            <Card.Body>
              <div className="fs-1"></div>
              <Card.Title> Total Books </Card.Title>
              <h2 className="text-primary"> {books?.length || 0}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center shadow-sm border-0 ">
            <Card.Body>
              <div className="fs-1">My Borrows</div>
              <h2 className="text-warning ">{borrows?.length || 0}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center shadow-sm border-0">
            <Card.Body>
              <Card.Title>Available Books </Card.Title>
              <h2 ClassName="text-success"> {availableCount}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Card.Title className="mb-3"> Recent Borrows </Card.Title>
              {borrows?.length > 0 ? (
                <table className="table table-hover">
                  <thead className=" table-dark">
                    <tr>
                      <th>#</th>
                      <th>Book </th>
                      <th> Due Dates</th>
                      <th> Status </th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrows?.slice(0, 5).map((item, i) => (
                      <tr key={item._id}>
                        <td>{i + 1}</td>
                        <td>
                          {item.bookId?.title?.slice(0, 30) || item.title}
                        </td>
                        <td>{item.dueDate?.slice(0, 10)}</td>
                        <td>
                          <Badge
                            bg={
                              item.status === "returned" ? "success" : "warning"
                            }
                          >
                            {item.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-muted">
                  {" "}
                  No borrows yet.
                  <a href="/" className="ms-2">
                    {" "}
                    Browse books!{" "}
                  </a>
                </p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </UserLayout>
  );
};

export default Dashboard;
