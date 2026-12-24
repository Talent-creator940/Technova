from flask import Flask,render_template,jsonify,request
import os,random,datetime
app=Flask(__name__);sales=[]
@app.route("/")
def home():return render_template("index.html")
@app.route("/api/health")
def health():return jsonify(status="LIVE",shop="TALENTC ENTERPRISE")
@app.route("/api/pos/sale",methods=["POST"])
def pos_sale():
 d=request.json or {};total=sum(float(i["price"])*int(i.get("qty",1)) for i in d.get("items",[]))
 r={"receipt_no":"TC-"+str(random.randint(100000,999999)),"total":total,"date":str(datetime.datetime.now())}
 sales.append(r);return jsonify(ok=True,receipt=r)
if __name__=="__main__":app.run(host="0.0.0.0",port=int(os.environ.get("PORT",5000)))