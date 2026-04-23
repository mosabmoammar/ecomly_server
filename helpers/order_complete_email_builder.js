exports.buildEmail = (userName, order, shippingDetailsUsername) => {
  const orderTemplates = [];
  for (const orderItem of order.orderItems) {
    orderTemplates.push(
      orderItemTemplate(
        orderItem.productImage,
        orderItem.productName,
        orderItem.productPrice,
        orderItem.quantity,
        orderItem.selectedColor,
        orderItem.selectedSize,
      ),
    );
  }
  const orderRows = orderTemplates.join(" ");

  return `
  <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
  <html dir="ltr" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
  <head>
    <meta charset="UTF-8">
    <meta content="width=device-width, initial-scale=1" name="viewport">
    <meta name="x-apple-disable-message-reformatting">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta content="telephone=no" name="format-detection">
    <title>Your Ecomly order</title><!--[if (mso 16)]>
      <style type="text/css">
        a {text-decoration: none;}
      </style>
    <![endif]--><!--[if gte mso 9]><style>sup { font-size: 100% !important; }</style><![endif]--><!--[if gte mso 9]>
    <xml>
      <o:OfficeDocumentSettings>
        <o:AllowPNG></o:AllowPNG>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
    <![endif]--><!--[if !mso]><!-- -->
    <link href="https://fonts.googleapis.com/css2?family=Raleway&display=swap" rel="stylesheet"><!--<![endif]-->
    <style type="text/css">
      #outlook a { padding: 0; }
      .es-button { mso-style-priority: 100 !important; text-decoration: none !important; }
      a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; }
      .es-desk-hidden { display: none; float: left; overflow: hidden; width: 0; max-height: 0; line-height: 0; mso-hide: all; }
      [data-ogsb] .es-button { border-width: 0 !important; padding: 10px 20px 10px 20px !important; }
      body { width: 100%; height: 100%; }
      table { border-collapse: collapse; }
      td, a, span { border-collapse: collapse; mso-line-height-rule: exactly; }
      @media only screen and (max-width: 600px) {
        *[class="gmail-fix"] { display: none !important; }
        p, a { line-height: 150% !important; }
        h1, h1 a { line-height: 120% !important; }
        h2, h2 a { line-height: 120% !important; }
        h3, h3 a { line-height: 120% !important; }
        h4, h4 a { line-height: 120% !important; }
        h5, h5 a { line-height: 120% !important; }
        h6, h6 a { line-height: 120% !important; }
        .es-header-body p { }
        .es-content-body p { }
        .es-footer-body p { }
        .es-infoblock p { }
        h1 { font-size: 30px !important; text-align: left; }
        h2 { font-size: 24px !important; text-align: left; }
        h3 { font-size: 20px !important; text-align: left; }
        h4 { font-size: 24px !important; text-align: left; }
        h5 { font-size: 20px !important; text-align: left; }
        h6 { font-size: 16px !important; text-align: left; }
        .es-content-body h4 a, .es-header-body h4 a, .es-footer-body h4 a { font-size: 24px !important; }
        .es-content-body h5 a, .es-header-body h5 a, .es-footer-body h5 a { font-size: 20px !important; }
        .es-content-body h6 a, .es-header-body h6 a, .es-footer-body h6 a { font-size: 16px !important; }
        .es-menu td a { font-size: 14px !important; }
        .es-header-body p, .es-header-body a { font-size: 14px !important; }
        .es-content-body p, .es-content-body a { font-size: 14px !important; }
        .es-footer-body p, .es-footer-body a { font-size: 12px !important; }
        .es-infoblock p, .es-infoblock a { font-size: 12px !important; }
        *[class="es-m-txt-c"] { text-align: center !important; }
        *[class="es-m-txt-r"] { text-align: right !important; }
        *[class="es-m-txt-l"] { text-align: left !important; }
        *[class="es-m-txt-c"] h1, *[class="es-m-txt-c"] h2, *[class="es-m-txt-c"] h3 { text-align: center !important; }
        *[class="es-m-txt-r"] h1, *[class="es-m-txt-r"] h2, *[class="es-m-txt-r"] h3 { text-align: right !important; }
        *[class="es-m-txt-l"] h1, *[class="es-m-txt-l"] h2, *[class="es-m-txt-l"] h3 { text-align: left !important; }
        *[class="es-m-p0r"] { padding-right: 0 !important; }
        *[class="es-m-p0l"] { padding-left: 0 !important; }
        .es-m-p5 { padding: 5px !important; }
        .es-m-p5t { padding-top: 5px !important; }
        .es-m-p5b { padding-bottom: 5px !important; }
        .es-m-p5r { padding-right: 5px !important; }
        .es-m-p5l { padding-left: 5px !important; }
        .es-m-p10 { padding: 10px !important; }
        .es-m-p10t { padding-top: 10px !important; }
        .es-m-p10b { padding-bottom: 10px !important; }
        .es-m-p10r { padding-right: 10px !important; }
        .es-m-p10l { padding-left: 10px !important; }
        .es-m-p15 { padding: 15px !important; }
        .es-m-p15t { padding-top: 15px !important; }
        .es-m-p15b { padding-bottom: 15px !important; }
        .es-m-p15r { padding-right: 15px !important; }
        .es-m-p15l { padding-left: 15px !important; }
        .es-m-p20 { padding: 20px !important; }
        .es-m-p20t { padding-top: 20px !important; }
        .es-m-p20b { padding-bottom: 20px !important; }
        .es-m-p20r { padding-right: 20px !important; }
        .es-m-p20l { padding-left: 20px !important; }
        .es-m-p25 { padding: 25px !important; }
        .es-m-p25t { padding-top: 25px !important; }
        .es-m-p25b { padding-bottom: 25px !important; }
        .es-m-p25r { padding-right: 25px !important; }
        .es-m-p25l { padding-left: 25px !important; }
        .es-m-p30 { padding: 30px !important; }
        .es-m-p30t { padding-top: 30px !important; }
        .es-m-p30b { padding-bottom: 30px !important; }
        .es-m-p30r { padding-right: 30px !important; }
        .es-m-p30l { padding-left: 30px !important; }
        .es-m-p35 { padding: 35px !important; }
        .es-m-p35t { padding-top: 35px !important; }
        .es-m-p35b { padding-bottom: 35px !important; }
        .es-m-p35r { padding-right: 35px !important; }
        .es-m-p35l { padding-left: 35px !important; }
        .es-m-p40 { padding: 40px !important; }
        .es-m-p40t { padding-top: 40px !important; }
        .es-m-p40b { padding-bottom: 40px !important; }
        .es-m-p40r { padding-right: 40px !important; }
        .es-m-p40l { padding-left: 40px !important; }
        .es-desk-hidden { display: table-row !important; width: auto !important; overflow: visible !important; max-height: inherit !important; }
      }
    </style>
  </head>
  <body style="width:100%;height:100%;padding:0;Margin:0">
    <div class="es-wrapper-color" style="background-color:#FAFAFA">
      <!--[if gte mso 9]>
        <v:background xmlns:v="urn:schemas-microsoft-com:vml" fill="t">
          <v:fill type="tile" color="#FAFAFA"></v:fill>
        </v:background>
      <![endif]-->
      <table class="es-wrapper" width="100%" cellspacing="0" cellpadding="0"
        style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;padding:0;Margin:0;width:100%;height:100%;background-repeat:repeat;background-position:center top;background-color:#FAFAFA">
        <tr>
          <td valign="top">
            <!-- Header -->
            <table class="es-header" cellspacing="0" cellpadding="0" align="center"
              style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;width:100%;table-layout:fixed !important;background-color:transparent;background-repeat:repeat;background-position:center top">
              <tr>
                <td align="center">
                  <table class="es-header-body" cellspacing="0" cellpadding="0" bgcolor="#ffffff" align="center"
                    style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
                    <tr>
                      <td align="left" style="padding:0;Margin:0;padding-left:20px;padding-right:20px;padding-top:20px">
                        <table cellspacing="0" cellpadding="0" width="100%" role="none"
                          style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                          <tr>
                            <td valign="top" align="center" style="padding:0;Margin:0;width:560px">
                              <table cellspacing="0" cellpadding="0" width="100%" role="presentation"
                                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                                <tr>
                                  <td align="center" style="padding:0;Margin:0">
                                    <h1
                                      style="Margin:0;line-height:48px;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;font-size:40px;font-style:normal;font-weight:bold;color:#151515">
                                      Ecomly</h1>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>

            <!-- Content -->
            <table class="es-content" cellspacing="0" cellpadding="0" align="center"
              style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;width:100%;table-layout:fixed !important">
              <tr>
                <td align="center">
                  <table class="es-content-body" cellspacing="0" cellpadding="0" bgcolor="#ffffff" align="center"
                    style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">

                    <!-- Greeting -->
                    <tr>
                      <td align="left" style="padding:0;Margin:0;padding-left:20px;padding-right:20px;padding-top:20px">
                        <table cellspacing="0" cellpadding="0" width="100%" role="none"
                          style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                          <tr>
                            <td valign="top" align="center" style="padding:0;Margin:0;width:560px">
                              <table cellspacing="0" cellpadding="0" width="100%" role="presentation"
                                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                                <tr>
                                  <td align="center" class="es-m-p10t"
                                    style="padding:0;Margin:0;padding-left:40px;padding-right:40px;padding-top:20px">
                                    <h2
                                      style="Margin:0;line-height:36px;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;font-size:30px;font-style:normal;font-weight:bold;color:#151515">
                                      Hi ${userName}, your order is confirmed! 🎉</h2>
                                  </td>
                                </tr>
                                <tr>
                                  <td align="center"
                                    style="padding:0;Margin:0;padding-left:40px;padding-right:40px;padding-top:10px;padding-bottom:20px">
                                    <p
                                      style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:24px;letter-spacing:0;font-size:16px;font-style:normal;font-weight:400;color:#666666">
                                      Thank you for your purchase! We're getting your order ready. Here's a summary of what you ordered.</p>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <!-- Order ID -->
                    <tr>
                      <td align="left" style="padding:0;Margin:0;padding-left:20px;padding-right:20px">
                        <table cellspacing="0" cellpadding="0" width="100%" role="none"
                          style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                          <tr>
                            <td valign="top" align="center" style="padding:0;Margin:0;width:560px">
                              <table cellspacing="0" cellpadding="0" width="100%" role="presentation"
                                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#F5F5F5;border-radius:8px">
                                <tr>
                                  <td align="left" style="padding:15px 20px;Margin:0">
                                    <p
                                      style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:22px;font-size:14px;font-weight:600;color:#151515">
                                      Order ID: <span style="color:#666666;font-weight:400">${order._id}</span></p>
                                    <p
                                      style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:22px;font-size:14px;font-weight:600;color:#151515;margin-top:5px">
                                      Order Date: <span style="color:#666666;font-weight:400">${new Date(order.createdAt).toDateString()}</span></p>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <!-- Order Items Header -->
                    <tr>
                      <td align="left" style="padding:0;Margin:0;padding-left:20px;padding-right:20px;padding-top:20px">
                        <table cellspacing="0" cellpadding="0" width="100%" role="none"
                          style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                          <tr>
                            <td valign="top" align="center" style="padding:0;Margin:0;width:560px">
                              <table cellspacing="0" cellpadding="0" width="100%" role="presentation"
                                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                                <tr>
                                  <td align="center" class="es-m-p10t"
                                    style="padding:0;Margin:0;padding-left:0px;padding-right:0px;padding-top:10px">
                                    <h3
                                      style="Margin:0;line-height:28px;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;font-size:22px;font-style:normal;font-weight:bold;color:#151515;text-align:left">
                                      Your Items</h3>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <!-- Dynamic Order Rows -->
                    ${orderRows}

                    <!-- Order Total -->
                    <tr>
                      <td align="left" style="padding:0;Margin:0;padding-left:20px;padding-right:20px;padding-top:10px;padding-bottom:10px">
                        <table cellspacing="0" cellpadding="0" width="100%" role="none"
                          style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                          <tr>
                            <td valign="top" align="center" style="padding:0;Margin:0;width:560px">
                              <table cellspacing="0" cellpadding="0" width="100%" role="presentation"
                                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;border-top:2px solid #F0F0F0">
                                <tr>
                                  <td align="right" style="padding:15px 0;Margin:0">
                                    <p
                                      style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:24px;font-size:18px;font-weight:700;color:#151515">
                                      Total: $${order.totalPrice.toFixed(2)}</p>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <!-- Shipping Info -->
                    <tr>
                      <td align="left" style="padding:0;Margin:0;padding-left:20px;padding-right:20px;padding-bottom:20px">
                        <table cellspacing="0" cellpadding="0" width="100%" role="none"
                          style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                          <tr>
                            <td valign="top" align="center" style="padding:0;Margin:0;width:560px">
                              <table cellspacing="0" cellpadding="0" width="100%" role="presentation"
                                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#F5F5F5;border-radius:8px">
                                <tr>
                                  <td align="left" style="padding:15px 20px;Margin:0">
                                    <h4
                                      style="Margin:0;line-height:24px;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;font-size:16px;font-style:normal;font-weight:bold;color:#151515;margin-bottom:8px">
                                      Shipping To</h4>
                                    <p
                                      style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:22px;font-size:14px;color:#666666">
                                      ${shippingDetailsUsername}<br>
                                      ${order.shippingAddress?.address || ''}<br>
                                      ${order.shippingAddress?.city || ''}, ${order.shippingAddress?.postalCode || ''}<br>
                                      ${order.shippingAddress?.country || ''}
                                    </p>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                  </table>
                </td>
              </tr>
            </table>

            <!-- Footer -->
            <table class="es-footer" cellspacing="0" cellpadding="0" align="center"
              style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;width:100%;table-layout:fixed !important;background-color:transparent">
              <tr>
                <td align="center">
                  <table class="es-footer-body" cellspacing="0" cellpadding="0" bgcolor="#151515" align="center"
                    style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#151515;width:600px">
                    <tr>
                      <td align="left" style="padding:20px;Margin:0">
                        <table cellspacing="0" cellpadding="0" width="100%" role="none"
                          style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                          <tr>
                            <td valign="top" align="center" style="padding:0;Margin:0;width:560px">
                              <table cellspacing="0" cellpadding="0" width="100%" role="presentation"
                                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                                <tr>
                                  <td align="center" style="padding:0;Margin:0">
                                    <p
                                      style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:20px;font-size:13px;color:#CCCCCC">
                                      © ${new Date().getFullYear()} Ecomly. All rights reserved.</p>
                                    <p
                                      style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:20px;font-size:13px;color:#CCCCCC;margin-top:5px">
                                      If you have any questions, contact us at <a href="mailto:support@ecomly.com"
                                        style="color:#FFFFFF;text-decoration:underline">support@ecomly.com</a></p>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>

          </td>
        </tr>
      </table>
    </div>
  </body>
  </html>
  `;
};

function orderItemTemplate(
  itemImage,
  itemName,
  itemPrice,
  itemQuantity,
  selectedColor,
  selectedSize,
) {
  let colorTemplate = "";
  let sizeTemplate = "";

  if (selectedColor) {
    colorTemplate = `
      <tr>
        <td align="left" style="padding:0;Margin:0;padding-bottom:4px">
          <p style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:20px;font-size:13px;color:#888888">
            Color: <span style="color:#444444;font-weight:600">${selectedColor}</span>
          </p>
        </td>
      </tr>`;
  }

  if (selectedSize) {
    sizeTemplate = `
      <tr>
        <td align="left" style="padding:0;Margin:0;padding-bottom:4px">
          <p style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:20px;font-size:13px;color:#888888">
            Size: <span style="color:#444444;font-weight:600">${selectedSize}</span>
          </p>
        </td>
      </tr>`;
  }

  return `
    <tr>
      <td align="left" style="padding:0;Margin:0;padding-left:20px;padding-right:20px;padding-top:10px;padding-bottom:10px">
        <table cellspacing="0" cellpadding="0" width="100%" role="none"
          style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;border-bottom:1px solid #F0F0F0">
          <tr>
            <td valign="top" align="center" style="padding:0;Margin:0;width:560px">
              <table cellspacing="0" cellpadding="0" width="100%" role="presentation"
                style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                <tr>
                  <td align="left" valign="top" style="padding:0;Margin:0;padding-bottom:10px;width:90px">
                    <img src="${itemImage}" alt="${itemName}"
                      style="display:block;border:0;outline:none;text-decoration:none;mso-text-raise:0;border-radius:6px;object-fit:cover"
                      width="80" height="80">
                  </td>
                  <td align="left" valign="top" style="padding:0;Margin:0;padding-left:15px;padding-bottom:10px">
                    <table cellspacing="0" cellpadding="0" width="100%" role="presentation"
                      style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
                      <tr>
                        <td align="left" style="padding:0;Margin:0;padding-bottom:6px">
                          <p style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:22px;font-size:15px;font-weight:700;color:#151515">
                            ${itemName}
                          </p>
                        </td>
                      </tr>
                      ${colorTemplate}
                      ${sizeTemplate}
                      <tr>
                        <td align="left" style="padding:0;Margin:0;padding-bottom:4px">
                          <p style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:20px;font-size:13px;color:#888888">
                            Qty: <span style="color:#444444;font-weight:600">${itemQuantity}</span>
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td align="left" style="padding:0;Margin:0">
                          <p style="Margin:0;mso-line-height-rule:exactly;font-family:Raleway, Arial, sans-serif;line-height:22px;font-size:15px;font-weight:700;color:#151515">
                            $${Number(itemPrice).toFixed(2)}
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>`;
}