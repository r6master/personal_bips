import sys
import pandas as pd
from sklearn.linear_model import LinearRegression
from plot_print import print_output

bin1ColorCode = sys.argv[2]
bin2ColorCode = sys.argv[3]
bin1Count = int(sys.argv[4])
bin2Count = int(sys.argv[5])

color6=0
color7=0
colorA=0
colorB=0

if bin1ColorCode == '6':
    color6 = bin1Count;
elif bin1ColorCode == '7':
    color7 = bin1Count;
elif bin1ColorCode == 'A':
    colorA = bin1Count;
elif bin1ColorCode == 'B':
    colorB = bin1Count;

if bin2ColorCode == '6':
    color6 = bin2Count;
elif bin2ColorCode == '7':
    color7 = bin2Count;
elif bin2ColorCode == 'A':
    colorA = bin2Count;
elif bin2ColorCode == 'B':
    colorB = bin2Count;

#if package = [Samsung][LM281B+][Ra80][4000K] do below.
mlr1 = LinearRegression()
color_data1 = pd.read_csv("server/python/x_color.csv")
y1 = color_data1.color
x1 = color_data1.drop(['color'], axis=1)
mlr1.fit(x1, y1)

mlr2 = LinearRegression()
color_data2 = pd.read_csv("server/python/y_color.csv")
y2 = color_data2.color
x2 = color_data2.drop(['color'], axis=1)
mlr2.fit(x2, y2)

#[6, 7, A, B]
x = round(mlr1.predict([[color6, color7, colorA, colorB]])[0], 4)
y = round(mlr2.predict([[color6, color7, colorA, colorB]])[0], 4)
print(x, y)