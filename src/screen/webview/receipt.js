// import {getData} from '../../storage/local.storage'

export const  receipthtml = (valuec) => {
    // console.log(valuec)
    // getData("itemKey").then(resultData => console.log("result is = ",resultData));
    return (
        
      `<!DOCTYPE html>
    <html lang="en">
    
    <head>
        <style>
            body {
                margin: 0;
                padding: 0;
                font-family: 'PT Sans', sans-serif;
                background: gray;
            }
    
            @page {
                // size: 2.8in 11in;
                size: 8.3in 11in;
                margin-top: 0cm;
                margin-left: 0cm;
                margin-right: 0cm;
            }
    
            table {
                width: 100%;
            }
    
            tr {
                width: 100%;
    
            }
    
            h1 {
                text-align: center;
                vertical-align: middle;
            }
    
            #logo {
                width: 60%;
                text-align: center;
                -webkit-align-content: center;
                align-content: center;
                padding: 5px;
                margin: 2px;
                display: block;
                margin: 0 auto;
            }
    
            header {
                width: 100%;
                text-align: center;
                -webkit-align-content: center;
                align-content: center;
                vertical-align: middle;
            }
    
            .items thead {
                text-align: center;
            }
    
            .center-align {
                text-align: center;
            }
    
            .bill-details td {
                font-size: 12px;
            }
    
            .receipt {
                font-size: medium;
            }
    
            .items .heading {
                font-size: 12.5px;
                text-transform: uppercase;
                border-top:1px solid black;
                margin-bottom: 4px;
                border-bottom: 1px solid black;
                vertical-align: middle;
            }
    
            .items thead tr th:first-child,
            .items tbody tr td:first-child {
                width: 47%;
                min-width: 47%;
                max-width: 47%;
                word-break: break-all;
                text-align: left;
            }
    
            .items td {
                font-size: 16px;
                text-align: right;
                vertical-align: bottom;
            }
    
            .price::before {
                font-family: Arial;
                text-align: right;
            }
    
            .sum-up {
                text-align: right !important;
            }
            .total {
                font-size: 13px;
                border-top:1px dashed black !important;
                border-bottom:1px dashed black !important;
            }
            .total.text, .total.price {
                text-align: right;
            }
            .total.price::before {
            }
            .line {
                border-top:1px solid black !important;
            }
            .heading.rate {
                width: 20%;
            }
            .heading.amount {
                width: 25%;
            }
            .heading.qty {
                width: 5%
            }
            p {
                padding: 1px;
                margin: 0;
            }
            section, footer {
                font-size: 12px;
            }
            .w{
                color: #fff;
            }
        </style>
    </head>
    
    <body>
    <center>
        <div style="margin-top: 80px; background: #fff; color: #000; padding: 30px;">
        <header>
            <div id="logo" class="media" data-src="logo.png" src="./logo.png"></div>
    
        </header>
        
        <p>Bill For November : 01/09/2020</p>
        
        <!-- <br> -->
        <table class="bill-details">
            <tbody>
                <tr>
                    <td>DATE : <span>1</span></td>
                </tr>
                <tr>
                    <td>BILL STREET # : <span>${valuec.street}</span></td>
                </tr>
                <img src="https://aplebills.smartpowerbilling.com/static/img/geom2.png" width="60">
                <h3>APLE RECEIPT</h3>
                <tr>
                    <th class="center-align" colspan="2"><span class="receipt">November Receipt</span></th>
                </tr>
            </tbody>
        </table>
        
        <table class="items">
        <!--     <thead>
                <tr>
                    <th class="heading name">Item</th>
                    <th class="heading qty">Qty</th>
                    <th class="heading rate">Rate</th>
                    <th class="heading amount">Amount</th>
                </tr>
            </thead> -->
           <hr style="border: 2px dotted #000;">
            <tbody>
                <tr>
                    <td class="receipt">Account Name</td>
                    <td class="">-</td>
                    <td  class="w">-</td>
                    <td class="price">${valuec.displayName}</td>
                </tr>
                <tr>
                    <td class="receipt">Account No.</td>
                    <td class="">-</td>
                    <td class="w">-</td>
                    <td class="price">999000</td>
                </tr>
                <tr>
                    <td class="receipt">Contact No</td>
                    <td class="">-</td>
                    <td class="w">-</td>
                    <td class="price">#</td>
                </tr>
                <tr>
                    <td class="receipt">Billed Unit</td>
                    <td class="">-</td>
                    <td class="w">-</td>
                    <td class="price">${valuec.e_consumed}</td>
                </tr>
                <tr>
                    <td class="receipt total" style="">Billed Amount</td>
                    <td class="">-</td>
                    <td class="w">-</td>
                    <td class="price total">₦ ${valuec.billAmount}</td>
                </tr>
                <tr>
                    <td colspan="3" class="sum-up line">Month Due</td>
                    <td class="line price">₦ ${valuec.monthDue}</td>
                </tr>
                <tr>
                    <td colspan="3" class="sum-up">Previous Balance</td>
                    <td class="price">₦ ${valuec.previous_read}</td>
                </tr>
                <tr>
                    <td colspan="3" class="sum-up">Last Payment</td>
                    <td class="price">₦ ${valuec.lastPayment}</td>
                </tr>
                <tr>
                    <th colspan="3" class="total text">Total Outstanding</th>
                    <th class="total price">₦ ${valuec.totalOutstanding}</th>
                </tr>
            </tbody>
        </table>
        <section>
            <br>
            <p>
                Paid by : <span>CASH</span>
            </p>
            <p style="text-align:center">
                Thank you for your Payment!
            </p>
        </section>
        <footer style="text-align:center">
            <p>Powerd by Sterling Technologies And Systems</p>
            <!-- <p>www.dotworld.in</p> -->
        </footer>
        </div>
        </center>
        
 <script>
 $(document).ready(function () {
     window.print();
 });

 window.onunload = refreshParent;
 function refreshParent() {
     window.opener.location.reload(true);
 }
</script>
    </body>
    
    </html>`)
}