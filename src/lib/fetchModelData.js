/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 * @returns {Promise}       A Promise that should be filled with the response of the GET request.
 */
function fetchModel(url) {
  return new Promise(function (resolve, reject) {
    fetch(url)
      .then((response) => {
        // Kiểm tra xem phản hồi từ server có thành công không (status 200-299)
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        // Trả về dữ liệu dưới dạng object { data: ... } để khớp với các component
        resolve({ data: data });
      })
      .catch((error) => {
        // Báo lỗi nếu có vấn đề xảy ra
        reject(error);
      });
  });
}

export default fetchModel;