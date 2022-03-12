import sys
import time
from initialize_alloc_bin import initialize_alloc_bin
from initialize_alloc_bin import sort_binlist
from energy_algorithm import energy_based_on_one_bin
from other_algorithms import nearest_distance
from other_algorithms import string_distance
from other_algorithms import bar_type
from plot_print import print_output
from plot_print import plot_all_bins
#from tkinter import *
#from tkinter import Tk for Python 3.x
from tkinter.filedialog import askopenfilename
from conversion_functions import *
from initialize_alloc_bin import read_coordinate_data
from initialize_alloc_bin import select_algorithm
from initialize_alloc_bin import set_e_for_weight
from energy_algorithm import energy_based_on_two_bins


global dlist_all_pts
global bin_list
#print(time.strftime('%b-%d-%Y_%H%M%S', time.localtime()))

if len(sys.argv) != 6:
    print("Insufficient arguments")
    sys.exit()

#algorithm 1:energy1,2:energy2,3:distance,4:string_distance,5:bar_type,6:superpixels
algorithm = sys.argv[1]
# radius is for the local circle for energy algorithm (use when algorithm = 1 or 2).
# If radius = 0, it means initial placement to use default r.
radius = int(sys.argv[2])
bin1_count = int(sys.argv[3])
bin2_count = int(sys.argv[4])
coordinates = sys.argv[5]

# read coordinate data file and initialize allocation bin
dlist_all_pts = []
coordinates_list = coordinates.split(';')
#_print(coordinates_list)
for i in coordinates_list:
    if i == '':
        break
    #print(i)
    j = i.split(':')
    # print(j)
    xy_coord = [float(j[1]), float(j[2])]
    e_for_weight = ''
    if len(j) <= 3:
        string = ''
        alloc_bin = ''
    else:
        string = j[3]
        alloc_bin = ''
    dlist_all_pts.append({'id': j[0], 'xy_coord': xy_coord, 'string': string, 'alloc_bin': alloc_bin, 'pt_list': [], 'e_for_weight': e_for_weight})

num_of_LEDs = int(len(dlist_all_pts))
if num_of_LEDs != bin1_count + bin2_count:
    print(num_of_LEDs, bin1_count, bin2_count)
    print("total number of LEDs does not match bin1 quantity + bin2 quantity")
    sys.exit()

#_print(f"Number of LED coordinates: {num_of_LEDs}")
#_print(dlist_all_pts)

if algorithm == '6':
    initialize_alloc_bin('superpixel', 'bin1', min(bin1_count, bin2_count), dlist_all_pts, '', '')
else:
    initialize_alloc_bin('random', [bin1_count, bin2_count], dlist_all_pts, '', '', '')


# sort bin list and count number of LEDs
bin_list = sort_binlist(dlist_all_pts)
#plot_all_bins(bin_list, dlist_all_pts, 1)
#print_output(bin_list, dlist_all_pts)
# main algorithm
r_result = ''
if algorithm == '1':
    r_result = energy_based_on_one_bin(bin_list, dlist_all_pts, radius) # 에너지 기반
elif algorithm == '2':
    r_result = energy_based_on_two_bins(bin_list, dlist_all_pts, radius)  # 에너지 기반
elif algorithm == '3':
    nearest_distance(bin_list, dlist_all_pts)  # 거리 기반
elif algorithm == '4':
    string_distance(bin_list, dlist_all_pts)
elif algorithm == '5':
    bar_type(bin_list, dlist_all_pts)
else:
    energy_based_on_two_bins(bin_list, dlist_all_pts, radius)


#print(time.strftime('%b-%d-%Y_%H%M%S', time.localtime()), '\n')
#plot_all_bins(bin_list, dlist_all_pts, 1)
print_output(bin_list, dlist_all_pts, r_result)
